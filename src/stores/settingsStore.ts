import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SupportedLanguage } from '@/types/prayer';
import type { CalculationPreferences } from '@/types/prayer';
import {
  DEFAULT_CONGREGATION_SETTINGS,
  type CongregationSettings,
} from '@/types/congregation';

type SettingsState = {
  language: SupportedLanguage;
  hasCompletedOnboarding: boolean;
  prayerPreferences: CalculationPreferences;
  congregationSettings: CongregationSettings;
  hijriAdjustment: number;
  notificationsEnabled: boolean;
  setLanguage: (language: SupportedLanguage) => void;
  completeOnboarding: () => void;
  setHijriAdjustment: (days: number) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  updateCongregationPrayer: (
    prayer: keyof CongregationSettings,
    patch: Partial<CongregationSettings[keyof CongregationSettings]>
  ) => void;
  resetCongregationSettings: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: 'en',
      hasCompletedOnboarding: false,
      prayerPreferences: {
        method: 'ummAlQura',
        madhab: 'shafi',
      },
      congregationSettings: DEFAULT_CONGREGATION_SETTINGS,
      hijriAdjustment: 0,
      notificationsEnabled: true,
      setLanguage: (language) => set({ language }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setHijriAdjustment: (hijriAdjustment) => set({ hijriAdjustment }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      updateCongregationPrayer: (prayer, patch) =>
        set((state) => ({
          congregationSettings: {
            ...state.congregationSettings,
            [prayer]: {
              ...state.congregationSettings[prayer],
              ...patch,
            },
          },
        })),
      resetCongregationSettings: () =>
        set({ congregationSettings: DEFAULT_CONGREGATION_SETTINGS }),
    }),
    {
      name: 'towards-jannah-settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        language: state.language,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        prayerPreferences: state.prayerPreferences,
        congregationSettings: state.congregationSettings,
        hijriAdjustment: state.hijriAdjustment,
        notificationsEnabled: state.notificationsEnabled,
      }),
    }
  )
);
