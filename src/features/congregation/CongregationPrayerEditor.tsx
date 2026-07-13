import { View, Switch, TextInput, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { useTheme } from '@/hooks/useTheme';
import type { CongregationPrayerConfig } from '@/types/congregation';
import type { PrayerName } from '@/types/prayer';
import { spacing, radius } from '@/theme';

const OFFSET_OPTIONS = [5, 10, 15, 20, 25, 30];
const WARNING_OPTIONS = [5, 10, 15, 20];

type Props = {
  prayer: PrayerName;
  config: CongregationPrayerConfig;
  onChange: (patch: Partial<CongregationPrayerConfig>) => void;
};

export function CongregationPrayerEditor({ prayer, config, onChange }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const label = t(`congregation.prayers.${prayer}`);

  return (
    <Card>
      <View style={styles.header}>
        <Text variant="subtitle">{label}</Text>
        <Switch
          value={config.enabled}
          onValueChange={(enabled) => onChange({ enabled })}
          trackColor={{ false: theme.colors.border, true: theme.colors.primaryLight }}
          thumbColor={config.enabled ? theme.colors.primary : '#f4f4f4'}
          accessibilityLabel={`${label} ${t('congregation.enabled')}`}
        />
      </View>

      {config.enabled && (
        <>
          <Text variant="caption" muted style={styles.sectionLabel}>
            {t('congregation.offsetLabel')}
          </Text>
          <View style={styles.chipRow}>
            {OFFSET_OPTIONS.map((minutes) => {
              const selected = config.offsetMinutes === minutes && !config.fixedIqamahTime;
              return (
                <Text
                  key={minutes}
                  onPress={() =>
                    onChange({ offsetMinutes: minutes, fixedIqamahTime: undefined })
                  }
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected
                        ? theme.colors.congregation
                        : theme.colors.surfaceMuted,
                      color: selected ? '#fff' : theme.colors.text,
                    },
                  ]}
                >
                  +{minutes}
                </Text>
              );
            })}
          </View>

          <Text variant="caption" muted style={styles.sectionLabel}>
            {t('congregation.fixedTime')}
          </Text>
          <TextInput
            value={config.fixedIqamahTime ?? ''}
            onChangeText={(fixedIqamahTime) =>
              onChange({ fixedIqamahTime: fixedIqamahTime || undefined })
            }
            placeholder="14:30"
            placeholderTextColor={theme.colors.textTertiary}
            keyboardType="numbers-and-punctuation"
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surfaceMuted,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            accessibilityLabel={t('congregation.fixedTime')}
          />
          <Text variant="caption" muted>
            {t('congregation.fixedTimeHint')}
          </Text>

          <Text variant="caption" muted style={styles.sectionLabel}>
            {t('congregation.advanceWarning')}
          </Text>
          <View style={styles.chipRow}>
            {WARNING_OPTIONS.map((minutes) => {
              const selected = config.advanceWarningMinutes === minutes;
              return (
                <Text
                  key={minutes}
                  onPress={() => onChange({ advanceWarningMinutes: minutes })}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected
                        ? theme.colors.accent
                        : theme.colors.surfaceMuted,
                      color: selected ? '#1A1F23' : theme.colors.text,
                    },
                  ]}
                >
                  {minutes} {t('common.min')}
                </Text>
              );
            })}
          </View>
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionLabel: { marginTop: spacing.md, marginBottom: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    overflow: 'hidden',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    marginBottom: spacing.xs,
  },
});
