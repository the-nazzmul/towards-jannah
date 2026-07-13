import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { useTheme } from '@/hooks/useTheme';
import type { NextCongregationInfo } from '@/types/congregation';
import { formatPrayerTime } from '@/services/prayer/prayerCalculator';
import { spacing, radius } from '@/theme';

type Props = {
  next: NextCongregationInfo | null;
  onOpenSettings?: () => void;
};

export function CongregationHeroCard({ next, onOpenSettings }: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();

  if (!next) {
    return (
      <Card highlight elevated>
        <Text variant="label" congregation>
          {t('home.nextCongregation')}
        </Text>
        <Text variant="subtitle" style={styles.mt}>
          {t('congregation.hero')}
        </Text>
      </Card>
    );
  }

  const { event, minutesUntilCongregation, isWarningPeriod } = next;
  const prayerLabel = t(`congregation.prayers.${event.prayer}`);
  const congregationTimeLabel = formatPrayerTime(
    event.congregationTime,
    i18n.language
  );

  const statusText = isWarningPeriod
    ? t('home.getReady')
    : minutesUntilCongregation <= 0
      ? t('home.congregationNow')
      : t('home.congregationIn', { minutes: minutesUntilCongregation });

  return (
    <Card highlight elevated style={{ backgroundColor: theme.colors.congregationGlow }}>
      <View style={styles.row}>
        <Text variant="label" congregation>
          {t('home.nextCongregation')}
        </Text>
        {isWarningPeriod && (
          <View style={[styles.badge, { backgroundColor: theme.colors.warning }]}>
            <Text style={styles.badgeText}>{t('home.getReady')}</Text>
          </View>
        )}
      </View>

      <Text variant="hero" congregation style={styles.prayerName}>
        {prayerLabel}
      </Text>

      <Text variant="title" style={styles.status}>
        {statusText}
      </Text>

      <View style={[styles.timeRow, { borderTopColor: theme.colors.border }]}>
        <View>
          <Text variant="caption" muted>
            {t('prayer.iqamah')}
          </Text>
          <Text variant="subtitle" congregation>
            {congregationTimeLabel}
          </Text>
        </View>
        <View style={styles.alignEnd}>
          <Text variant="caption" muted>
            {t('prayer.adhan')}
          </Text>
          <Text variant="body">
            {formatPrayerTime(event.adhanTime, i18n.language)}
          </Text>
        </View>
      </View>

      {onOpenSettings && (
        <Text
          variant="caption"
          congregation
          style={styles.link}
          onPress={onOpenSettings}
        >
          {t('home.openSettings')} →
        </Text>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  mt: { marginTop: spacing.sm },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    color: '#1A1F23',
    fontSize: 11,
    fontWeight: '700',
  },
  prayerName: { marginTop: spacing.xs },
  status: { marginTop: spacing.sm, marginBottom: spacing.md },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: spacing.md,
    marginTop: spacing.sm,
  },
  alignEnd: { alignItems: 'flex-end' },
  link: { marginTop: spacing.md, fontWeight: '600' },
});
