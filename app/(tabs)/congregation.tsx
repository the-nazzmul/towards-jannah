import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CongregationPrayerEditor } from '@/features/congregation/CongregationPrayerEditor';
import { useSettingsStore } from '@/stores/settingsStore';
import { useLocationStore } from '@/stores/locationStore';
import { CONGREGATION_PRAYERS } from '@/types/congregation';
import { getScheduledCongregationCount } from '@/services/notifications/congregationScheduler';
import { refreshLocationAndPrayerTimes } from '@/services/location/locationService';
import { spacing } from '@/theme';

export default function CongregationScreen() {
  const { t } = useTranslation();
  const congregationSettings = useSettingsStore((s) => s.congregationSettings);
  const updateCongregationPrayer = useSettingsStore(
    (s) => s.updateCongregationPrayer
  );
  const resetCongregationSettings = useSettingsStore(
    (s) => s.resetCongregationSettings
  );
  const coords = useLocationStore((s) => s.coords);
  const [scheduledCount, setScheduledCount] = useState(0);

  useEffect(() => {
    void getScheduledCongregationCount().then(setScheduledCount);
  }, [congregationSettings]);

  useEffect(() => {
    if (coords) {
      void refreshLocationAndPrayerTimes();
    }
  }, [congregationSettings, coords]);

  return (
    <Screen scroll>
      <Text variant="title">{t('congregation.title')}</Text>
      <Text variant="body" muted style={styles.subtitle}>
        {t('congregation.subtitle')}
      </Text>

      <Card highlight elevated>
        <Text variant="body" congregation>
          {t('congregation.hero')}
        </Text>
      </Card>

      <Text variant="caption" muted style={styles.scheduled}>
        {t('congregation.scheduledAlerts', { count: scheduledCount })}
      </Text>

      {CONGREGATION_PRAYERS.map((prayer) => (
        <CongregationPrayerEditor
          key={prayer}
          prayer={prayer}
          config={congregationSettings[prayer]}
          onChange={(patch) => updateCongregationPrayer(prayer, patch)}
        />
      ))}

      <Card>
        <Text variant="caption" muted>
          {t('congregation.fridayNote')}
        </Text>
      </Card>

      <Button
        label={t('congregation.resetDefaults')}
        variant="secondary"
        onPress={() => {
          resetCongregationSettings();
        }}
        style={styles.reset}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { marginBottom: spacing.md, marginTop: spacing.xs },
  scheduled: { marginBottom: spacing.md },
  reset: { marginTop: spacing.sm },
});
