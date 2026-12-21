export type PageId = 'home' | 'mapa' | 'cine4d';

export type ActiveModalType =
  | null
  | 'carrusel'
  | 'dinosaurios'
  | 'juegos'
  | 'comidas'
  | 'consejos'
  | 'horarios'
  | 'contacto'
  | 'terminos';

export interface NavigateOptions {
  pinId?: string;
  sectionId?: string;
}

export type MapPinCategory = 'juegos' | 'servicios' | 'gastronomia';

export interface MapPinData {
  id: string;
  name: string;
  category: MapPinCategory;
  categoryLabel: string;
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
}
