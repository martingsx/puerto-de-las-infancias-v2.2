/**
 * Cloudflare Worker + Workers KV API para Puerto de las Infancias
 * (100% gratuito sin tarjeta de crédito, sin pausas por inactividad).
 *
 * Rutas públicas (cacheadas en CDN para tráfico masivo):
 * - GET /park-data      -> Devuelve park-data.json desde KV (Cache-Control: max-age=60)
 * - GET /media/:key     -> Sirve imágenes subidas desde KV (inmutables, 1 año)
 *
 * Rutas protegidas (requieren Bearer token HMAC-SHA256 emitido por /auth/login):
 * - POST /auth/login    -> Verifica usuario + clave con PBKDF2-SHA256 (100.000 iteraciones)
 * - PUT /park-data      -> Actualiza park-data.json en KV
 * - POST /upload        -> Sube imagen (PNG/JPG/WEBP/GIF máx 2 MB) a KV
 */

export interface Env {
  PARK_KV: KVNamespace;
  ADMIN_PBKDF2_HASH: string;
  SESSION_SECRET: string;
  ALLOWED_ORIGIN?: string;
}

const PBKDF2_SALT_HEX = '70756572746f2d696e66616e636961732d323032362d73616c74';
const PBKDF2_ITERATIONS = 100_000;
const TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutos
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIMES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

function corsHeaders(env: Env, origin: string | null): Record<string, string> {
  const allowed = env.ALLOWED_ORIGIN && env.ALLOWED_ORIGIN !== '*' ? env.ALLOWED_ORIGIN : '*';
  const allowOrigin = allowed === '*' ? '*' : origin === allowed ? allowed : allowed;

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  env: Env,
  origin: string | null,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(env, origin),
      ...extraHeaders,
    },
  });
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function verifyCredentials(
  username: string,
  passphrase: string,
  expectedHashHex: string
): Promise<boolean> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(`${username.trim().toLowerCase()}:${passphrase.trim()}`),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );

  const salt = hexToBytes(PBKDF2_SALT_HEX);
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt.buffer as ArrayBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    256
  );

  const derived = new Uint8Array(bits);
  const expected = hexToBytes(expectedHashHex);
  return timingSafeEqual(derived, expected);
}

async function signSessionToken(secret: string): Promise<string> {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payloadBytes = new TextEncoder().encode(JSON.stringify({ exp, role: 'admin' }));
  const payloadB64 = toBase64Url(payloadBytes);

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadB64}.${sigB64}`;
}

async function verifyBearerToken(request: Request, secret: string): Promise<boolean> {
  const auth = request.headers.get('Authorization');
  if (!auth || !auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadB64, sigB64] = parts;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );

  try {
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes.buffer as ArrayBuffer,
      new TextEncoder().encode(payloadB64)
    );
    if (!valid) return false;

    const payloadJson = new TextDecoder().decode(fromBase64Url(payloadB64));
    const parsed = JSON.parse(payloadJson) as { exp?: number; role?: string };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env, origin) });
    }

    // 1. Lectura pública de datos del parque desde KV (cacheada 60s en CDN)
    if (request.method === 'GET' && url.pathname === '/park-data') {
      const text = await env.PARK_KV.get('park-data.json', 'text');
      if (!text) {
        return jsonResponse({ data: null }, 200, env, origin, {
          'Cache-Control': 'public, max-age=15',
        });
      }
      return new Response(text, {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=60, s-maxage=60',
          ...corsHeaders(env, origin),
        },
      });
    }

    // 2. Servir imágenes públicas subidas a KV
    if (request.method === 'GET' && url.pathname.startsWith('/media/')) {
      const key = url.pathname.slice(1); // "media/..."
      const result = await env.PARK_KV.getWithMetadata<{ contentType?: string }>(key, 'arrayBuffer');
      if (!result.value) {
        return jsonResponse({ error: 'Imagen no encontrada' }, 404, env, origin);
      }
      return new Response(result.value, {
        status: 200,
        headers: {
          'Content-Type': result.metadata?.contentType || 'image/webp',
          'Cache-Control': 'public, max-age=31536000, immutable',
          ...corsHeaders(env, origin),
        },
      });
    }

    // 3. Autenticación Admin -> emite Bearer token efímero (sin cookies)
    if (request.method === 'POST' && url.pathname === '/auth/login') {
      if (!env.ADMIN_PBKDF2_HASH || !env.SESSION_SECRET) {
        return jsonResponse({ error: 'Secrets del servidor no configurados' }, 500, env, origin);
      }

      try {
        const body = (await request.json()) as { username?: string; passphrase?: string };
        const ok = await verifyCredentials(
          body.username ?? '',
          body.passphrase ?? '',
          env.ADMIN_PBKDF2_HASH
        );

        if (!ok) {
          return jsonResponse({ error: 'Credenciales inválidas' }, 401, env, origin);
        }

        const token = await signSessionToken(env.SESSION_SECRET);
        return jsonResponse({ token, expiresIn: TOKEN_TTL_MS / 1000 }, 200, env, origin, {
          'Cache-Control': 'no-store',
        });
      } catch {
        return jsonResponse({ error: 'Solicitud inválida' }, 400, env, origin);
      }
    }

    // 4. Guardar cambios del parque en KV (protegido)
    if (request.method === 'PUT' && url.pathname === '/park-data') {
      const authorized = await verifyBearerToken(request, env.SESSION_SECRET);
      if (!authorized) {
        return jsonResponse({ error: 'No autorizado' }, 401, env, origin);
      }

      try {
        const raw = await request.text();
        JSON.parse(raw); // valida que sea JSON válido
        await env.PARK_KV.put('park-data.json', raw);
        return jsonResponse({ ok: true }, 200, env, origin, { 'Cache-Control': 'no-store' });
      } catch {
        return jsonResponse({ error: 'JSON inválido' }, 400, env, origin);
      }
    }

    // 5. Subir imagen a KV desde Admin (protegido)
    if (request.method === 'POST' && url.pathname === '/upload') {
      const authorized = await verifyBearerToken(request, env.SESSION_SECRET);
      if (!authorized) {
        return jsonResponse({ error: 'No autorizado' }, 401, env, origin);
      }

      const contentType = request.headers.get('Content-Type') ?? '';
      const ext = ALLOWED_MIMES[contentType];
      if (!ext) {
        return jsonResponse({ error: 'Formato de imagen no permitido' }, 400, env, origin);
      }

      const buf = await request.arrayBuffer();
      if (buf.byteLength === 0 || buf.byteLength > MAX_UPLOAD_BYTES) {
        return jsonResponse({ error: 'La imagen debe pesar menos de 2 MB' }, 400, env, origin);
      }

      const objectKey = `media/${crypto.randomUUID()}.${ext}`;
      await env.PARK_KV.put(objectKey, buf, {
        metadata: { contentType },
      });

      const publicUrl = `${url.origin}/${objectKey}`;
      return jsonResponse({ url: publicUrl }, 201, env, origin, { 'Cache-Control': 'no-store' });
    }

    return jsonResponse({ error: 'Ruta no encontrada' }, 404, env, origin);
  },
};
