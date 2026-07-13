import { useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { CongregationHeroCard } from '@/features/congregation/CongregationHeroCard';
import { PrayerScheduleRow } from '@/features/prayer/PrayerScheduleRow';
import { useLocationStore } from '@/stores/locationStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { useCongregationSync } from '@/hooks/useCongregationSync';
import { getHijriDate, getGregorianLabel } from '@/services/hijri/hijriService';
import { getAllCongregationEventsForDay } from '@/services/congregation/congregationCalculator';
import { OBLIGATORY_PRAYERS } from '@/types/prayer';
import { getPrayerTime } from '@/services/prayer/prayerCalculator';
import { spacing } from '@/theme';

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { refresh } = useCongregationSync();

  const isLoading = useLocationStore((s) => s.isLoading);
  const error = useLocationStore((s) => s.error);
  const cityLabel = useLocationStore((s) => s.cityLabel);
  const prayerTimes = useLocationStore((s) => s.prayerTimes);
  const nextCongregation = useLocationStore((s) => s.nextCongregation);
  const congregationSettings = useSettingsStore((s) => s.congregationSettings);
  const hijriAdjustment = useSettingsStore((s) => s.hijriAdjustment);

  useEffect(() => {
    if (!prayerTimes) {
      void refresh();
    }
  }, [prayerTimes, refresh]);

  const hijri = getHijriDate(new Date(), hijriAdjustment);
  const congregationEvents =
    prayerTimes
      ? getAllCongregationEventsForDay(prayerTimes, congregationSettings)
      : [];

  return (
    <Screen scroll>
      <View style={styles.header}>
        <View>
          <Text variant="label" muted>
            {t('app.name')}
          </Text>
          <Text variant="caption" muted>
            {getGregorianLabel(new Date(), i18n.language)}
          </Text>
          <Text variant="caption" congregation>
            {t('home.hijriDate')}: {hijri.formatted}
          </Text>
        </View>
        <Pressable onPress={() => void refresh()} accessibilityRole="button">
          <Text variant="caption" congregation>
            {t('home.refresh')}
          </Text>
        </Pressable>
      </View>

      <CongregationHeroCard
        next={nextCongregation}
        onOpenSettings={() => router.push('/(tabs)/congregation')}
      />

      {isLoading && (
        <Text muted style={styles.center}>
          {t('home.loading')}
        </Text>
      )}

      {error && (
        <View style={styles.errorBox}>
          <Text>{t('home.locationError')}</Text>
          <Button
            label={t('home.refresh')}
            variant="congregation"
            onPress={() => void refresh()}
            style={styles.mt}
          />
        </View>
      )}

      {cityLabel && (
        <Text variant="caption" muted style={styles.location}>
          {t('home.location')}: {cityLabel}
        </Text>
      )}

      {prayerTimes && (
        <>
          <Text variant="subtitle" style={styles.section}>
            {t('home.todaySchedule')}
          </Text>
          {OBLIGATORY_PRAYERS.map((prayer) => {
            const adhan = getPrayerTime(prayerTimes, prayer);
            if (!adhan) return null;
            const cong = congregationEvents.find((e) => e.prayer === prayer);
            const isNext = nextCongregation?.event.prayer === prayer;
            return (
              <PrayerScheduleRow
                key={prayer}
                prayer={prayer}
                adhanTime={adhan}
                congregationTime={cong?.congregationTime}
                highlight={isNext}
              />
            );
          })}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  center: { textAlign: 'center', marginVertical: spacing.lg },
  errorBox: { marginBottom: spacing.md },
  mt: { marginTop: spacing.sm },
  location: { marginBottom: spacing.md },
  section: { marginBottom: spacing.sm },
});
