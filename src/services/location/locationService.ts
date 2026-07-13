import * as Location from 'expo-location';
import { useLocationStore } from '@/stores/locationStore';
import { calculatePrayerTimes } from '@/services/prayer/prayerCalculator';
import {
  buildCongregationEvents,
  getNextCongregation,
} from '@/services/congregation/congregationCalculator';
import { useSettingsStore } from '@/stores/settingsStore';
import { rescheduleCongregationNotifications } from '@/services/notifications/congregationScheduler';

export async function requestLocationPermission(): Promise<boolean> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === Location.PermissionStatus.GRANTED;
}

export async function getCurrentPosition() {
  return Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
}

export async function reverseGeocodeLabel(
  latitude: number,
  longitude: number
): Promise<string | null> {
  try {
    const results = await Location.reverseGeocodeAsync({ latitude, longitude });
    const place = results[0];
    if (!place) return null;
    const parts = [place.city, place.region, place.country].filter(Boolean);
    return parts.join(', ') || null;
  } catch {
    return null;
  }
}

export async function refreshLocationAndPrayerTimes(): Promise<void> {
  const store = useLocationStore.getState();
  const settings = useSettingsStore.getState();

  store.setLoading(true);
  store.setError(null);

  try {
    const granted = await requestLocationPermission();
    if (!granted) {
      store.setError('location_permission_denied');
      return;
    }

    const position = await getCurrentPosition();
    const { latitude, longitude } = position.coords;
    const label = await reverseGeocodeLabel(latitude, longitude);

    store.setCoords({ latitude, longitude }, label);

    const prayerTimes = calculatePrayerTimes(latitude, longitude);
    store.setPrayerTimes(prayerTimes);

    const events = buildCongregationEvents(
      prayerTimes,
      settings.congregationSettings
    );
    store.setCongregationEvents(events);
    store.setNextCongregation(getNextCongregation(events));

    if (settings.notificationsEnabled) {
      await rescheduleCongregationNotifications(
        prayerTimes,
        settings.congregationSettings
      );
    }
  } catch {
    store.setError('location_unavailable');
  } finally {
    store.setLoading(false);
  }
}

export function recalculateFromStoredLocation(): void {
  const store = useLocationStore.getState();
  const settings = useSettingsStore.getState();
  if (!store.coords) return;

  const prayerTimes = calculatePrayerTimes(
    store.coords.latitude,
    store.coords.longitude
  );
  store.setPrayerTimes(prayerTimes);

  const events = buildCongregationEvents(
    prayerTimes,
    settings.congregationSettings
  );
  store.setCongregationEvents(events);
  store.setNextCongregation(getNextCongregation(events));
}
