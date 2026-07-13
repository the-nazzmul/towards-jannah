import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/ui/Text';
import { useTheme } from '@/hooks/useTheme';
import { formatPrayerTime } from '@/services/prayer/prayerCalculator';
import type { PrayerName } from '@/types/prayer';
import { spacing, radius } from '@/theme';

type Props = {
  prayer: PrayerName;
  adhanTime: Date;
  congregationTime?: Date;
  highlight?: boolean;
};

export function PrayerScheduleRow({
  prayer,
  adhanTime,
  congregationTime,
  highlight = false,
}: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const label =
    prayer === 'sunrise'
      ? 'Sunrise'
      : t(`congregation.prayers.${prayer}`, { defaultValue: prayer });

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: highlight
            ? theme.colors.congregationGlow
            : theme.colors.surface,
          borderColor: highlight ? theme.colors.congregation : theme.colors.border,
        },
      ]}
    >
      <Text variant="body" congregation={highlight} style={styles.name}>
        {label}
      </Text>
      <View style={styles.times}>
        <View style={styles.timeCol}>
          <Text variant="caption" muted>
            {t('prayer.adhan')}
          </Text>
          <Text>{formatPrayerTime(adhanTime, i18n.language)}</Text>
        </View>
        {congregationTime && (
          <View style={styles.timeCol}>
            <Text variant="caption" muted>
              {t('prayer.iqamah')}
            </Text>
            <Text congregation={highlight}>
              {formatPrayerTime(congregationTime, i18n.language)}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  name: { flex: 1, fontWeight: '600' },
  times: { flexDirection: 'row', gap: spacing.lg },
  timeCol: { alignItems: 'flex-end' },
});
