import { useEffect, useRef } from 'react';
import { useLocationStore } from '@/stores/locationStore';
import { useSettingsStore } from '@/stores/settingsStore';
import {
  refreshLocationAndPrayerTimes,
  recalculateFromStoredLocation,
} from '@/services/location/locationService';
import {
  buildCongregationEvents,
  getNextCongregation,
} from '@/services/congregation/congregationCalculator';
import { rescheduleCongregationNotifications } from '@/services/notifications/congregationScheduler';

/** Keeps congregation countdown and notifications in sync */
export function useCongregationSync() {
  const coords = useLocationStore((s) => s.coords);
  const prayerTimes = useLocationStore((s) => s.prayerTimes);
  const congregationSettings = useSettingsStore((s) => s.congregationSettings);
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!prayerTimes) return;

    const tick = () => {
      const events = buildCongregationEvents(prayerTimes, congregationSettings);
      useLocationStore.getState().setCongregationEvents(events);
      useLocationStore.getState().setNextCongregation(getNextCongregation(events));
    };

    tick();
    intervalRef.current = setInterval(tick, 30_000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [prayerTimes, congregationSettings]);

  useEffect(() => {
    if (!prayerTimes || !notificationsEnabled) return;
    void rescheduleCongregationNotifications(prayerTimes, congregationSettings);
  }, [prayerTimes, congregationSettings, notificationsEnabled]);

  useEffect(() => {
    if (coords) {
      recalculateFromStoredLocation();
    }
  }, [congregationSettings, coords]);

  return { refresh: refreshLocationAndPrayerTimes };
}
