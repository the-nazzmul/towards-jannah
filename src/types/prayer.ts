export type PrayerName = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const OBLIGATORY_PRAYERS: PrayerName[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export type PrayerTimeEntry = {
  name: PrayerName;
  time: Date;
};

export type DailyPrayerTimes = {
  date: Date;
  coordinates: { latitude: number; longitude: number };
  timezone: string;
  prayers: PrayerTimeEntry[];
};

export type CalculationPreferences = {
  method: 'ummAlQura';
  madhab: 'shafi';
};

export type SupportedLanguage = 'en' | 'ar' | 'bn' | 'hi' | 'ur';

export type ContentLanguage = 'en' | 'bn';

export type QuranTranslationId = 'sahih-international' | 'bayaan-foundation';

export type TafsirId = 'ibn-kathir-en' | 'abu-bakr-zakaria-bn';
