import { addMinutes, parse, isValid } from 'date-fns';
import type { PrayerName } from '@/types/prayer';
import type { DailyPrayerTimes } from '@/types/prayer';
import type {
  CongregationEvent,
  CongregationSettings,
  NextCongregationInfo,
} from '@/types/congregation';
import { CONGREGATION_PRAYERS } from '@/types/congregation';
import { getPrayerTime } from '@/services/prayer/prayerCalculator';

function resolveCongregationTime(
  adhanTime: Date,
  config: CongregationSettings[PrayerName]
): Date {
  if (config.fixedIqamahTime) {
    const parsed = parse(config.fixedIqamahTime, 'HH:mm', adhanTime);
    if (isValid(parsed)) {
      return parsed;
    }
  }
  return addMinutes(adhanTime, config.offsetMinutes);
}

export function buildCongregationEvents(
  dailyTimes: DailyPrayerTimes,
  settings: CongregationSettings,
  now = new Date()
): CongregationEvent[] {
  const events: CongregationEvent[] = [];

  for (const prayer of CONGREGATION_PRAYERS) {
    const config = settings[prayer];
    const adhanTime = getPrayerTime(dailyTimes, prayer);
    if (!adhanTime) continue;

    const congregationTime = resolveCongregationTime(adhanTime, config);
    const warningTime =
      config.enabled && config.advanceWarningMinutes > 0
        ? addMinutes(congregationTime, -config.advanceWarningMinutes)
        : null;

    if (congregationTime <= now && (!warningTime || warningTime <= now)) {
      continue;
    }

    events.push({
      prayer,
      adhanTime,
      congregationTime,
      warningTime,
      enabled: config.enabled,
    });
  }

  return events.sort(
    (a, b) => a.congregationTime.getTime() - b.congregationTime.getTime()
  );
}

export function getNextCongregation(
  events: CongregationEvent[],
  now = new Date()
): NextCongregationInfo | null {
  const upcoming = events
    .filter((e) => e.enabled)
    .find((e) => e.congregationTime > now || (e.warningTime && e.warningTime > now));

  if (!upcoming) return null;

  const msUntilCongregation = upcoming.congregationTime.getTime() - now.getTime();
  const minutesUntilCongregation = Math.max(0, Math.ceil(msUntilCongregation / 60000));

  const isWarningPeriod =
    upcoming.warningTime !== null &&
    now >= upcoming.warningTime &&
    now < upcoming.congregationTime;

  const msUntilWarning = upcoming.warningTime
    ? upcoming.warningTime.getTime() - now.getTime()
    : null;
  const minutesUntilWarning =
    msUntilWarning !== null ? Math.max(0, Math.ceil(msUntilWarning / 60000)) : null;

  return {
    event: upcoming,
    minutesUntilCongregation,
    minutesUntilWarning,
    isWarningPeriod,
    label: upcoming.prayer,
  };
}

export function getAllCongregationEventsForDay(
  dailyTimes: DailyPrayerTimes,
  settings: CongregationSettings
): CongregationEvent[] {
  const events: CongregationEvent[] = [];

  for (const prayer of CONGREGATION_PRAYERS) {
    const config = settings[prayer];
    const adhanTime = getPrayerTime(dailyTimes, prayer);
    if (!adhanTime) continue;

    const congregationTime = resolveCongregationTime(adhanTime, config);
    const warningTime =
      config.enabled && config.advanceWarningMinutes > 0
        ? addMinutes(congregationTime, -config.advanceWarningMinutes)
        : null;

    events.push({
      prayer,
      adhanTime,
      congregationTime,
      warningTime,
      enabled: config.enabled,
    });
  }

  return events;
}
