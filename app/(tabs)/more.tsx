import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { SUPPORTED_LANGUAGES, applyRtlForLanguage } from '@/i18n';
import type { SupportedLanguage } from '@/types/prayer';
import { useTheme } from '@/hooks/useTheme';
import { fatwaService } from '@/services/content/fatwaService';
import { spacing } from '@/theme';
import { useEffect, useState } from 'react';

export default function MoreScreen() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const hijriAdjustment = useSettingsStore((s) => s.hijriAdjustment);
  const setHijriAdjustment = useSettingsStore((s) => s.setHijriAdjustment);
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const setNotificationsEnabled = useSettingsStore(
    (s) => s.setNotificationsEnabled
  );
  const [fatwaAvailable, setFatwaAvailable] = useState(false);

  useEffect(() => {
    void fatwaService.isAvailable().then(setFatwaAvailable);
  }, []);

  const changeLanguage = async (code: SupportedLanguage) => {
    setLanguage(code);
    await i18n.changeLanguage(code);
    await applyRtlForLanguage(code);
  };

  return (
    <Screen scroll>
      <Text variant="title">{t('more.title')}</Text>

      <Card>
        <Text variant="subtitle">{t('more.language')}</Text>
        {SUPPORTED_LANGUAGES.map((lang) => (
          <Pressable
            key={lang.code}
            style={[
              styles.langRow,
              language === lang.code && {
                backgroundColor: theme.colors.congregationGlow,
              },
            ]}
            onPress={() => void changeLanguage(lang.code)}
          >
            <Text>{lang.nativeLabel}</Text>
            {language === lang.code && <Text congregation>✓</Text>}
          </Pressable>
        ))}
      </Card>

      <Card>
        <Text variant="subtitle">{t('more.hijriAdjustment')}</Text>
        <View style={styles.adjustRow}>
          {[-2, -1, 0, 1, 2].map((days) => (
            <Pressable
              key={days}
              onPress={() => setHijriAdjustment(days)}
              style={[
                styles.adjustChip,
                {
                  backgroundColor:
                    hijriAdjustment === days
                      ? theme.colors.primary
                      : theme.colors.surfaceMuted,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    hijriAdjustment === days ? '#fff' : theme.colors.text,
                }}
              >
                {days > 0 ? `+${days}` : days}
              </Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <Card>
        <View style={styles.row}>
          <Text variant="subtitle">{t('more.notifications')}</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primaryLight,
            }}
            thumbColor={
              notificationsEnabled ? theme.colors.primary : '#f4f4f4'
            }
          />
        </View>
      </Card>

      <Card>
        <Text variant="subtitle">{t('more.fatwa')}</Text>
        <Text variant="caption" muted>
          {fatwaAvailable
            ? t('more.fatwa')
            : t('more.fatwaComingSoon')}
        </Text>
      </Card>

      <Card>
        <Text variant="subtitle">{t('more.about')}</Text>
        <Text variant="body" muted style={styles.mt}>
          {t('app.tagline')}
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  langRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
    marginTop: spacing.sm,
  },
  adjustRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  adjustChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mt: { marginTop: spacing.sm },
});
