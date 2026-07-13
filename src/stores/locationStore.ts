import { create } from 'zustand';
import type { DailyPrayerTimes } from '@/types/prayer';
import type { CongregationEvent, NextCongregationInfo } from '@/types/congregation';

type LocationCoords = {
  latitude: number;
  longitude: number;
};

type LocationState = {
  coords: LocationCoords | null;
  cityLabel: string | null;
  isLoading: boolean;
  error: string | null;
  prayerTimes: DailyPrayerTimes | null;
  congregationEvents: CongregationEvent[];
  nextCongregation: NextCongregationInfo | null;
  setCoords: (coords: LocationCoords, cityLabel?: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setPrayerTimes: (prayerTimes: DailyPrayerTimes) => void;
  setCongregationEvents: (events: CongregationEvent[]) => void;
  setNextCongregation: (next: NextCongregationInfo | null) => void;
};

export const useLocationStore = create<LocationState>((set) => ({
  coords: null,
  cityLabel: null,
  isLoading: false,
  error: null,
  prayerTimes: null,
  congregationEvents: [],
  nextCongregation: null,
  setCoords: (coords, cityLabel = null) => set({ coords, cityLabel, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  setPrayerTimes: (prayerTimes) => set({ prayerTimes }),
  setCongregationEvents: (congregationEvents) => set({ congregationEvents }),
  setNextCongregation: (nextCongregation) => set({ nextCongregation }),
}));
