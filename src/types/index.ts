export type PageId = 'home' | 'mapa' | 'cine4d' | 'admin';

export type ActiveModalType =
  | null
  | 'carrusel'
  | 'dinosaurios'
  | 'juegos'
  | 'comidas'
  | 'consejos'
  | 'horarios'
  | 'reservas'
  | 'contacto'
  | 'terminos';

export interface NavigateOptions {
  pinId?: string;
  sectionId?: string;
}

export type MapPinCategory = 'juegos' | 'servicios' | 'gastronomia';

export type MapPinIconType =
  | 'atraccion'
  | 'comidas'
  | 'banos'
  | 'cine'
  | 'camping'
  | 'parking'
  | 'boleteria';

export interface MapPinData {
  id: string;
  name: string;
  category: MapPinCategory;
  categoryLabel: string;
  iconType: MapPinIconType;
  /** Horizontal coordinate in percentage (0–100) relative to the map image */
  xPercent: number;
  /** Vertical coordinate in percentage (0–100) relative to the map image */
  yPercent: number;
  description: string;
  highlight?: string;
}

export type MovieGenre = 'Aventura' | 'Fantasía' | 'Otros';

export interface CinemaMovie {
  id: string;
  title: string;
  titleLines: string[];
  subtitle: string;
  genre: MovieGenre;
  genreLabel: string;
  rating: string;
  duration: string;
  durationMinutes: number;
  synopsis: string;
  effects: string;
  accessibility: string;
  timeRange: '14:00 a 16:00 hs' | '16:00 a 18:00 hs' | '18:00 a 20:00 hs';
  showtimes: string[];
  posterKey: 'patrulla' | 'avengers' | 'projectx' | 'spiderman' | 'breakingbad';
  /** Optional custom image URL or validated base64 data URI uploaded from Admin Panel */
  customPosterUrl?: string;
}

export interface ParkScheduleConfig {
  isOpen: boolean;
  openHoursText: string;
  closedBannerText: string;
  closedReasonText: string;
  closedAlertMode: 'both' | 'topbar' | 'popup';
}

export interface ParkPricingConfig {
  parkEntryPrice: string;
  attractionsPrice: string;
  cinema4dPrice: string;
  pricingNote: string;
  reservationsEmail: string;
}

export interface ParkNewsItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  chips: string[];
  imageKey: 'dinos' | 'aerial' | 'atracciones' | 'cine4d' | 'juegos' | 'comidas';
  customImageUrl?: string;
  photoCaption?: string;
  isActive: boolean;
  mapPinId?: string;
}

export interface ParkSiteData {
  schedule: ParkScheduleConfig;
  pricing: ParkPricingConfig;
  movies: CinemaMovie[];
  news: ParkNewsItem[];
  updatedAt: string;
}
