import { CINEMA_MOVIES } from '../data/cinemaData';
import type { ParkNewsItem, ParkPricingConfig, ParkSiteData } from '../types';
import {
  assertAdminAuthenticated,
  getAdminBearerToken,
  sanitizeEmail,
  sanitizeImageUrl,
  sanitizeText,
  validateImageFile,
} from './adminSecurityService';

export const DEFAULT_PARK_NEWS: ParkNewsItem[] = [
  {
    id: 'tierra-dinosaurios',
    badge: '¡Nueva Atracción!',
    title: '¡Expedición a “Tierra de Dinosaurios”!',
    description:
      'Cruzá el gran portal de madera y adentrate en un sendero natural rodeado de dinosaurios a escala real, cascada, vegetación jurásica y estaciones interactivas ideales para sacar las mejores fotos en familia.',
    chips: ['Escala real', 'Sendero con cascada', 'Toda la familia'],
    imageKey: 'dinos',
    photoCaption: 'Puntos fotográficos jurásicos',
    isActive: true,
    mapPinId: 'tierra-dinosaurios',
  },
];

export const DEFAULT_PARK_PRICING: ParkPricingConfig = {
  parkEntryPrice:
    'Entrada general al predio: Consultar valor vigente en boletería · Menores de 4 años y personas con CUD: Sin cargo',
  attractionsPrice:
    'El Gran Carrusel y juegos mecánicos: Tickets individuales en boletería · Plazas blandas y Tierra de Dinosaurios: Incluidas con el ingreso',
  cinema4dPrice: 'Funciones Cines del Puerto 4D (Sala E-Motion): Ticket diferencial en boletería del cine',
  pricingNote:
    'Valores sujetos a actualización. Descuentos especiales para contingentes escolares e instituciones educativas con reserva previa.',
  reservationsEmail: 'reservas@puertodelasinfancias.com.ar',
};

export const DEFAULT_PARK_DATA: ParkSiteData = {
  schedule: {
    isOpen: true,
    openHoursText: '14:00 a 20:00 hs',
    closedBannerText: 'HOY NO ABRIMOS',
    closedReasonText:
      'Por condiciones climáticas o mantenimiento programado hoy el parque permanecerá cerrado. ¡Te esperamos en nuestra próxima jornada!',
    closedAlertMode: 'both',
  },
  pricing: DEFAULT_PARK_PRICING,
  movies: CINEMA_MOVIES,
  news: DEFAULT_PARK_NEWS,
  updatedAt: new Date().toISOString(),
};

function sanitizeParkSiteData(data: ParkSiteData): ParkSiteData {
  return {
    schedule: {
      isOpen: Boolean(data.schedule.isOpen),
      openHoursText: sanitizeText(data.schedule.openHoursText, 80) || '14:00 a 20:00 hs',
      closedBannerText: sanitizeText(data.schedule.closedBannerText, 60) || 'HOY NO ABRIMOS',
      closedReasonText: sanitizeText(data.schedule.closedReasonText, 320),
      closedAlertMode: ['both', 'topbar', 'popup'].includes(data.schedule.closedAlertMode)
        ? data.schedule.closedAlertMode
        : 'both',
    },
    pricing: {
      parkEntryPrice: sanitizeText(
        data.pricing?.parkEntryPrice ?? DEFAULT_PARK_PRICING.parkEntryPrice,
        240
      ),
      attractionsPrice: sanitizeText(
        data.pricing?.attractionsPrice ?? DEFAULT_PARK_PRICING.attractionsPrice,
        240
      ),
      cinema4dPrice: sanitizeText(
        data.pricing?.cinema4dPrice ?? DEFAULT_PARK_PRICING.cinema4dPrice,
        240
      ),
      pricingNote: sanitizeText(
        data.pricing?.pricingNote ?? DEFAULT_PARK_PRICING.pricingNote,
        280
      ),
      reservationsEmail: sanitizeEmail(
        data.pricing?.reservationsEmail ?? DEFAULT_PARK_PRICING.reservationsEmail
      ),
    },
    movies: data.movies.map((m) => ({
      ...m,
      id: sanitizeText(m.id, 60),
      title: sanitizeText(m.title, 100),
      titleLines: m.titleLines.map((l) => sanitizeText(l, 60)),
      subtitle: sanitizeText(m.subtitle, 100),
      genreLabel: sanitizeText(m.genreLabel, 60),
      rating: sanitizeText(m.rating, 60),
      duration: sanitizeText(m.duration, 40),
      synopsis: sanitizeText(m.synopsis, 420),
      effects: sanitizeText(m.effects, 50),
      accessibility: sanitizeText(m.accessibility, 60),
      showtimes: m.showtimes.map((s) => sanitizeText(s, 20)).filter(Boolean),
      customPosterUrl: sanitizeImageUrl(m.customPosterUrl),
    })),
    news: data.news.map((n) => ({
      ...n,
      id: sanitizeText(n.id, 60),
      badge: sanitizeText(n.badge, 50),
      title: sanitizeText(n.title, 120),
      description: sanitizeText(n.description, 500),
      chips: n.chips.map((c) => sanitizeText(c, 40)).filter(Boolean),
      photoCaption: n.photoCaption ? sanitizeText(n.photoCaption, 80) : undefined,
      customImageUrl: sanitizeImageUrl(n.customImageUrl),
      isActive: Boolean(n.isActive),
    })),
    updatedAt: new Date().toISOString(),
  };
}

export interface ParkDataAdapter {
  load(): Promise<ParkSiteData>;
  save(data: ParkSiteData): Promise<ParkSiteData>;
  reset(): Promise<ParkSiteData>;
  uploadImage(file: File): Promise<string>;
}

const PARK_API_URL = (import.meta.env.VITE_PARK_API_URL as string | undefined)?.replace(/\/+$/, '');

// Almacenamiento en RAM volátil para pruebas locales sin backend (CERO localStorage, CERO cookies)
let memoryParkData: ParkSiteData = DEFAULT_PARK_DATA;

const inMemoryParkAdapter: ParkDataAdapter = {
  async load(): Promise<ParkSiteData> {
    return memoryParkData;
  },
  async save(data: ParkSiteData): Promise<ParkSiteData> {
    assertAdminAuthenticated();
    memoryParkData = sanitizeParkSiteData(data);
    return memoryParkData;
  },
  async reset(): Promise<ParkSiteData> {
    assertAdminAuthenticated();
    memoryParkData = { ...DEFAULT_PARK_DATA, updatedAt: new Date().toISOString() };
    return memoryParkData;
  },
  async uploadImage(file: File): Promise<string> {
    assertAdminAuthenticated();
    validateImageFile(file);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const safe = sanitizeImageUrl(reader.result);
          if (safe) resolve(safe);
          else reject(new Error('Imagen inválida o no permitida.'));
        } else {
          reject(new Error('No se pudo leer la imagen'));
        }
      };
      reader.onerror = () => reject(new Error('Error al procesar la imagen'));
      reader.readAsDataURL(file);
    });
  },
};

function createCloudflareParkAdapter(apiUrl: string): ParkDataAdapter {
  return {
    async load(): Promise<ParkSiteData> {
      try {
        const res = await fetch(`${apiUrl}/park-data`, {
          method: 'GET',
          credentials: 'omit',
        });
        if (!res.ok) return DEFAULT_PARK_DATA;
        const parsed = (await res.json()) as Partial<ParkSiteData> | { data: null };
        if (!parsed || ('data' in parsed && parsed.data === null)) {
          return DEFAULT_PARK_DATA;
        }
        const siteData = parsed as Partial<ParkSiteData>;
        return sanitizeParkSiteData({
          schedule: { ...DEFAULT_PARK_DATA.schedule, ...siteData.schedule },
          pricing: { ...DEFAULT_PARK_PRICING, ...siteData.pricing },
          movies:
            Array.isArray(siteData.movies) && siteData.movies.length > 0
              ? siteData.movies
              : DEFAULT_PARK_DATA.movies,
          news: Array.isArray(siteData.news) ? siteData.news : DEFAULT_PARK_DATA.news,
          updatedAt: siteData.updatedAt ?? DEFAULT_PARK_DATA.updatedAt,
        });
      } catch {
        // Fallback seguro si el usuario está sin señal
        return DEFAULT_PARK_DATA;
      }
    },

    async save(data: ParkSiteData): Promise<ParkSiteData> {
      assertAdminAuthenticated();
      const token = getAdminBearerToken();
      if (!token) {
        throw new Error('Falta token de sesión del servidor. Volvé a iniciar sesión.');
      }

      const sanitized = sanitizeParkSiteData(data);
      const res = await fetch(`${apiUrl}/park-data`, {
        method: 'PUT',
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(sanitized),
      });

      if (!res.ok) {
        throw new Error('No se pudo guardar en Cloudflare R2. Verificá tu sesión.');
      }
      return sanitized;
    },

    async reset(): Promise<ParkSiteData> {
      return this.save({ ...DEFAULT_PARK_DATA, updatedAt: new Date().toISOString() });
    },

    async uploadImage(file: File): Promise<string> {
      assertAdminAuthenticated();
      validateImageFile(file);
      const token = getAdminBearerToken();
      if (!token) {
        throw new Error('Falta token de sesión del servidor. Volvé a iniciar sesión.');
      }

      const res = await fetch(`${apiUrl}/upload`, {
        method: 'POST',
        credentials: 'omit',
        headers: {
          'Content-Type': file.type,
          Authorization: `Bearer ${token}`,
        },
        body: file,
      });

      if (!res.ok) {
        throw new Error('Error al subir la imagen a Cloudflare R2.');
      }
      const payload = (await res.json()) as { url?: string };
      const safe = sanitizeImageUrl(payload.url);
      if (!safe) {
        throw new Error('La URL devuelta por el servidor no es válida.');
      }
      return safe;
    },
  };
}

export const parkDataAdapter: ParkDataAdapter = PARK_API_URL
  ? createCloudflareParkAdapter(PARK_API_URL)
  : inMemoryParkAdapter;
