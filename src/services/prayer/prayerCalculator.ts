import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes as AdhanPrayerTimes,
} from 'adhan';
import type { DailyPrayerTimes, PrayerName, PrayerTimeEntry } from '@/types/prayer';

function getMethod() {
  return CalculationMethod.UmmAlQura();
}

function getMadhab() {
  return Madhab.Shafi;
}

function buildPrayerEntries(times: AdhanPrayerTimes): PrayerTimeEntry[] {
  const entries: PrayerTimeEntry[] = [
    { name: 'fajr', time: times.fajr },
    { name: 'sunrise', time: times.sunrise },
    { name: 'dhuhr', time: times.dhuhr },
    { name: 'asr', time: times.asr },
    { name: 'maghrib', time: times.maghrib },
    { name: 'isha', time: times.isha },
  ];
  return entries;
}

export function calculatePrayerTimes(
  latitude: number,
  longitude: number,
  date: Date = new Date()
): DailyPrayerTimes {
  const coordinates = new Coordinates(latitude, longitude);
  const params = getMethod();
  params.madhab = getMadhab();

  const prayerDate = new Date(date);
  prayerDate.setHours(12, 0, 0, 0);

  const times = new AdhanPrayerTimes(coordinates, prayerDate, params);
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return {
    date: prayerDate,
    coordinates: { latitude, longitude },
    timezone,
    prayers: buildPrayerEntries(times),
  };
}

export function getPrayerTime(
  dailyTimes: DailyPrayerTimes,
  prayer: PrayerName
): Date | undefined {
  return dailyTimes.prayers.find((p) => p.name === prayer)?.time;
}

export function formatPrayerTime(date: Date, locale: string): string {
  return date.toLocaleTimeString(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function getNextPrayer(dailyTimes: DailyPrayerTimes, now = new Date()) {
  const upcoming = dailyTimes.prayers.find((p) => p.time > now);
  if (upcoming) {
    return upcoming;
  }
  return dailyTimes.prayers[0];
}
