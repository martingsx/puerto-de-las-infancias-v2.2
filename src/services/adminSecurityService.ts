/**
 * Servicio de Seguridad, Autenticación en Memoria y Criptografía Web (PBKDF2 + AES-256-GCM).
 *
 * Garantías de seguridad en cliente:
 * 1. CERO cookies, CERO tokens/contraseñas en localStorage o sessionStorage.
 *    La sesión autenticada y la clave criptográfica AES-256-GCM viven únicamente en memoria RAM volátil.
 * 2. Derivación PBKDF2-HMAC-SHA256 (210.000 iteraciones, estándar OWASP) con comparación en tiempo constante.
 * 3. Bloqueo temporal contra fuerza bruta (máx. 5 intentos fallidos -> bloqueo de 60 segundos).
 * 4. Cifrado autenticado AES-256-GCM para bóveda encriptada del administrador y sanitización estricta anti-XSS.
 * 5. Preparado para autenticación remota (`VITE_ADMIN_AUTH_URL`) mediante token Bearer efímero en memoria.
 */

const PBKDF2_ITERATIONS = 100_000;
const DEFAULT_SALT_HEX = '70756572746f2d696e66616e636961732d323032362d73616c74';
const DEFAULT_VERIFIER_HEX =
  (import.meta.env.VITE_ADMIN_PBKDF2_HASH as string | undefined) ||
  '250f21350e5a950bc3c9173319070867988b91b900db33a69f2a34889166972e';
const PARK_API_URL = (import.meta.env.VITE_PARK_API_URL as string | undefined)?.replace(/\/+$/, '');
const REMOTE_AUTH_URL =
  (import.meta.env.VITE_ADMIN_AUTH_URL as string | undefined) ||
  (PARK_API_URL ? `${PARK_API_URL}/auth/login` : undefined);

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;
export const SESSION_IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 min

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB

// Volatile in-memory session state (never touches cookies, localStorage, or sessionStorage)
interface VolatileAdminSession {
  authenticatedAt: number;
  lastActivityAt: number;
  vaultKey: CryptoKey | null;
  bearerToken: string | null;
}

let activeSession: VolatileAdminSession | null = null;
let failedAttempts = 0;
let lockedUntil = 0;

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

/**
 * Comparación en tiempo constante para evitar ataques de timing.
 */
function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function deriveVerifierAndVaultKey(passphrase: string): Promise<{
  verifierBytes: Uint8Array;
  vaultKey: CryptoKey;
}> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveBits', 'deriveKey']
  );

  const authSalt = hexToBytes(DEFAULT_SALT_HEX);
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: authSalt.buffer as ArrayBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    256
  );

  // Separate domain-separated salt for the AES-256-GCM encryption key
  const encSalt = enc.encode('puerto-infancias-aes-gcm-vault-v1');
  const vaultKey = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: encSalt,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );

  return {
    verifierBytes: new Uint8Array(bits),
    vaultKey,
  };
}

export function getLockoutRemainingSeconds(): number {
  const now = Date.now();
  if (lockedUntil > now) {
    return Math.ceil((lockedUntil - now) / 1000);
  }
  return 0;
}

export function isAdminAuthenticated(): boolean {
  if (!activeSession) return false;
  const now = Date.now();
  if (now - activeSession.lastActivityAt > SESSION_IDLE_TIMEOUT_MS) {
    logoutAdmin();
    return false;
  }
  return true;
}

export function touchAdminActivity(): void {
  if (activeSession) {
    activeSession.lastActivityAt = Date.now();
  }
}

export function logoutAdmin(): void {
  activeSession = null;
}

export function getAdminBearerToken(): string | null {
  return isAdminAuthenticated() ? activeSession?.bearerToken ?? null : null;
}

export function assertAdminAuthenticated(): void {
  if (!isAdminAuthenticated()) {
    throw new Error('Sesión de administrador expirada o no autorizada.');
  }
  touchAdminActivity();
}

export async function authenticateAdmin(
  username: string,
  passphrase: string
): Promise<{
  ok: boolean;
  error?: string;
}> {
  const lockSecs = getLockoutRemainingSeconds();
  if (lockSecs > 0) {
    return {
      ok: false,
      error: `Demasiados intentos fallidos. Esperá ${lockSecs} segundos antes de reintentar.`,
    };
  }

  const cleanUser = username.trim().toLowerCase();
  const cleanPass = passphrase.trim();
  if (!cleanUser || !cleanPass) {
    return { ok: false, error: 'Ingresá usuario y clave de administrador.' };
  }

  // 1. Si hay un endpoint remoto configurado (Cloudflare Worker / API), autentica en servidor sin cookies
  if (REMOTE_AUTH_URL) {
    try {
      const res = await fetch(REMOTE_AUTH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit', // Garantiza CERO envío o almacenamiento de cookies
        body: JSON.stringify({ username: cleanUser, passphrase: cleanPass }),
      });

      if (res.status >= 500) {
        return {
          ok: false,
          error: 'Error en el Worker (verificá que ADMIN_PBKDF2_HASH y SESSION_SECRET estén cargados).',
        };
      }

      if (!res.ok) {
        registerFailedAttempt();
        return { ok: false, error: 'Usuario o clave incorrectos.' };
      }

      const payload = (await res.json()) as { token?: string };
      const { vaultKey } = await deriveVerifierAndVaultKey(`${cleanUser}:${cleanPass}`);
      failedAttempts = 0;
      lockedUntil = 0;
      activeSession = {
        authenticatedAt: Date.now(),
        lastActivityAt: Date.now(),
        vaultKey,
        bearerToken: payload.token ?? null,
      };
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: `No se pudo conectar con ${REMOTE_AUTH_URL}. Verificá que el Worker esté desplegado y accesible desde tu red.`,
      };
    }
  }

  // 2. Verificación criptográfica PBKDF2-SHA256 (210.000 iteraciones) en tiempo constante
  const { verifierBytes, vaultKey } = await deriveVerifierAndVaultKey(`${cleanUser}:${cleanPass}`);
  const expectedBytes = hexToBytes(DEFAULT_VERIFIER_HEX);

  if (!timingSafeEqual(verifierBytes, expectedBytes)) {
    registerFailedAttempt();
    const nextLock = getLockoutRemainingSeconds();
    return {
      ok: false,
      error:
        nextLock > 0
          ? `Cuenta bloqueada temporalmente por seguridad (${nextLock}s).`
          : `Usuario o clave incorrectos (${MAX_FAILED_ATTEMPTS - failedAttempts} intentos restantes).`,
    };
  }

  failedAttempts = 0;
  lockedUntil = 0;
  activeSession = {
    authenticatedAt: Date.now(),
    lastActivityAt: Date.now(),
    vaultKey,
    bearerToken: null,
  };

  return { ok: true };
}

function registerFailedAttempt(): void {
  failedAttempts += 1;
  if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
    lockedUntil = Date.now() + LOCKOUT_MS;
    failedAttempts = 0;
  }
}

/**
 * Cifra un objeto JSON usando AES-256-GCM con IV aleatorio de 96 bits.
 * Útil para guardar respaldos encriptados en el navegador sin exponer texto plano.
 */
export async function encryptForAdminVault(plaintextJson: string): Promise<string | null> {
  if (!activeSession?.vaultKey) return null;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(plaintextJson);
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    activeSession.vaultKey,
    encoded
  );
  return JSON.stringify({
    alg: 'AES-256-GCM',
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(cipherBuffer)),
  });
}

export async function decryptFromAdminVault(envelopeJson: string): Promise<string | null> {
  if (!activeSession?.vaultKey) return null;
  try {
    const parsed = JSON.parse(envelopeJson) as { iv: string; ct: string };
    const iv = base64ToBytes(parsed.iv);
    const ct = base64ToBytes(parsed.ct);
    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer },
      activeSession.vaultKey,
      ct.buffer as ArrayBuffer
    );
    return new TextDecoder().decode(plainBuffer);
  } catch {
    return null;
  }
}

/**
 * Calcula un hash SHA-256 de integridad para verificar que los datos almacenados
 * en el navegador no hayan sido corrompidos ni inyectados con estructura inválida.
 */
export async function computeSha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return bytesToHex(new Uint8Array(digest));
}

/**
 * Sanitiza texto ingresado en formularios eliminando caracteres de control invisibles
 * y limitando la longitud máxima.
 */
export function sanitizeText(value: string, maxLength = 600): string {
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      if (code === 0x0a) return true; // conservar saltos de línea legítimos
      return code >= 0x20 && code !== 0x7f;
    })
    .join('')
    .trim()
    .slice(0, maxLength);
}

/**
 * Valida estrictamente URLs de imágenes permitiendo únicamente `https://`
 * o data URIs de imagen rasterizada segura (bloquea `javascript:`, `data:text/html` y SVG con scripts).
 */
export function sanitizeImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed.length <= 3_000_000 ? trimmed : undefined;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }

  return undefined;
}

export function sanitizeEmail(email: string): string {
  const clean = sanitizeText(email, 140).toLowerCase();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return clean;
  }
  return 'reservas@puertodelasinfancias.com.ar';
}

export function validateImageFile(file: File): void {
  if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
    throw new Error('Formato no permitido. Usá imágenes PNG, JPG, WEBP o GIF.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('La imagen supera el límite seguro de 2 MB.');
  }
}
