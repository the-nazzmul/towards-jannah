import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { PrayerScheduleRow } from '@/features/prayer/PrayerScheduleRow';
import { useLocationStore } from '@/stores/locationStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { getAllCongregationEventsForDay } from '@/services/congregation/congregationCalculator';
import { OBLIGATORY_PRAYERS } from '@/types/prayer';
import { getPrayerTime } from '@/services/prayer/prayerCalculator';
import { spacing } from '@/theme';
import { StyleSheet } from 'react-native';

export default function PrayerScreen() {
  const { t } = useTranslation();
  const prayerTimes = useLocationStore((s) => s.prayerTimes);
  const congregationSettings = useSettingsStore((s) => s.congregationSettings);

  const events = prayerTimes
    ? getAllCongregationEventsForDay(prayerTimes, congregationSettings)
    : [];

  return (
    <Screen scroll>
      <Text variant="title">{t('prayer.title')}</Text>
      <Text variant="caption" muted style={styles.meta}>
        {t('prayer.method')} · {t('prayer.madhab')}
      </Text>

      {prayerTimes ? (
        OBLIGATORY_PRAYERS.map((prayer) => {
          const adhan = getPrayerTime(prayerTimes, prayer);
          if (!adhan) return null;
          const cong = events.find((e) => e.prayer === prayer);
          return (
            <PrayerScheduleRow
              key={prayer}
              prayer={prayer}
              adhanTime={adhan}
              congregationTime={cong?.enabled ? cong.congregationTime : undefined}
            />
          );
        })
      ) : (
        <Text muted>{t('home.loading')}</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  meta: { marginBottom: spacing.lg, marginTop: spacing.xs },
});
