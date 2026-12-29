import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_PARK_DATA,
  parkDataAdapter,
} from '../services/parkDataService';
import type {
  CinemaMovie,
  ParkNewsItem,
  ParkPricingConfig,
  ParkScheduleConfig,
  ParkSiteData,
} from '../types';
import { ParkDataContext } from './useParkData';

export function ParkDataProvider({ children }: { children: ReactNode }) {
  const [parkData, setParkData] = useState<ParkSiteData>(DEFAULT_PARK_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    parkDataAdapter
      .load()
      .then((loaded) => {
        if (active) setParkData(loaded);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const saveAll = useCallback(async (nextData: ParkSiteData) => {
    setIsSaving(true);
    try {
      const saved = await parkDataAdapter.save(nextData);
      setParkData(saved);
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateSchedule = useCallback(
    async (schedule: ParkScheduleConfig) => {
      await saveAll({ ...parkData, schedule });
    },
    [parkData, saveAll]
  );

  const updatePricing = useCallback(
    async (pricing: ParkPricingConfig) => {
      await saveAll({ ...parkData, pricing });
    },
    [parkData, saveAll]
  );

  const updateMovies = useCallback(
    async (movies: CinemaMovie[]) => {
      await saveAll({ ...parkData, movies });
    },
    [parkData, saveAll]
  );

  const updateNews = useCallback(
    async (news: ParkNewsItem[]) => {
      await saveAll({ ...parkData, news });
    },
    [parkData, saveAll]
  );

  const resetAll = useCallback(async () => {
    setIsSaving(true);
    try {
      const fresh = await parkDataAdapter.reset();
      setParkData(fresh);
    } finally {
      setIsSaving(false);
    }
  }, []);

  const uploadImage = useCallback(async (file: File) => {
    return parkDataAdapter.uploadImage(file);
  }, []);

  return (
    <ParkDataContext.Provider
      value={{
        parkData,
        isLoading,
        isSaving,
        updateSchedule,
        updatePricing,
        updateMovies,
        updateNews,
        saveAll,
        resetAll,
        uploadImage,
      }}
    >
      {children}
    </ParkDataContext.Provider>
  );
}
