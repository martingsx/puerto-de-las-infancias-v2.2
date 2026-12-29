import { createContext, useContext } from 'react';
import type {
  CinemaMovie,
  ParkNewsItem,
  ParkPricingConfig,
  ParkScheduleConfig,
  ParkSiteData,
} from '../types';

export interface ParkDataContextValue {
  parkData: ParkSiteData;
  isLoading: boolean;
  isSaving: boolean;
  updateSchedule: (schedule: ParkScheduleConfig) => Promise<void>;
  updatePricing: (pricing: ParkPricingConfig) => Promise<void>;
  updateMovies: (movies: CinemaMovie[]) => Promise<void>;
  updateNews: (news: ParkNewsItem[]) => Promise<void>;
  saveAll: (nextData: ParkSiteData) => Promise<void>;
  resetAll: () => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
}

export const ParkDataContext = createContext<ParkDataContextValue | null>(null);

export function useParkData() {
  const ctx = useContext(ParkDataContext);
  if (!ctx) {
    throw new Error('useParkData debe usarse dentro de ParkDataProvider');
  }
  return ctx;
}
