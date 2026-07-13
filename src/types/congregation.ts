import type { PrayerName } from './prayer';

/**
 * Congregation (jama'ah) configuration per prayer.
 * This is the core domain model — the app exists primarily to alert users
 * when local congregation is approaching.
 */
export type CongregationPrayerConfig = {
  /** Whether congregation alerts are active for this prayer */
  enabled: boolean;
  /**
   * Minutes after adhan when congregation (iqamah) typically begins.
   * Most masjids publish a fixed offset from adhan.
   */
  offsetMinutes: number;
  /**
   * How many minutes before congregation to fire the "get ready" alert.
   * e.g. 10 = notify at congregationTime - 10 min
   */
  advanceWarningMinutes: number;
  /**
   * Optional fixed iqamah time (HH:mm, 24h) overriding offset.
   * Useful when your masjid publishes exact times daily.
   */
  fixedIqamahTime?: string;
};

export type CongregationSettings = Record<PrayerName, CongregationPrayerConfig>;

export type CongregationEvent = {
  prayer: PrayerName;
  adhanTime: Date;
  congregationTime: Date;
  warningTime: Date | null;
  enabled: boolean;
};

export type NextCongregationInfo = {
  event: CongregationEvent;
  minutesUntilCongregation: number;
  minutesUntilWarning: number | null;
  isWarningPeriod: boolean;
  label: string;
};

export const CONGREGATION_PRAYERS: PrayerName[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export const DEFAULT_CONGREGATION_SETTINGS: CongregationSettings = {
  fajr: {
    enabled: true,
    offsetMinutes: 20,
    advanceWarningMinutes: 10,
  },
  sunrise: {
    enabled: false,
    offsetMinutes: 0,
    advanceWarningMinutes: 0,
  },
  dhuhr: {
    enabled: true,
    offsetMinutes: 15,
    advanceWarningMinutes: 10,
  },
  asr: {
    enabled: true,
    offsetMinutes: 10,
    advanceWarningMinutes: 10,
  },
  maghrib: {
    enabled: true,
    offsetMinutes: 5,
    advanceWarningMinutes: 5,
  },
  isha: {
    enabled: true,
    offsetMinutes: 15,
    advanceWarningMinutes: 10,
  },
};
