import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { useSettingsStore } from '@/stores/settingsStore';
import { refreshLocationAndPrayerTimes } from '@/services/location/locationService';
import { initializeNotifications } from '@/services/notifications/congregationScheduler';
import { spacing } from '@/theme';

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const completeOnboarding = useSettingsStore((s) => s.completeOnboarding);
  const setNotificationsEnabled = useSettingsStore(
    (s) => s.setNotificationsEnabled
  );
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const steps = [
    {
      title: t('onboarding.welcome'),
      body: t('onboarding.subtitle'),
      action: t('onboarding.getStarted'),
      onPress: () => setStep(1),
    },
    {
      title: t('onboarding.locationTitle'),
      body: t('onboarding.locationBody'),
      action: t('onboarding.enableLocation'),
      onPress: async () => {
        setLoading(true);
        await refreshLocationAndPrayerTimes();
        setLoading(false);
        setStep(2);
      },
    },
    {
      title: t('onboarding.congregationTitle'),
      body: t('onboarding.congregationBody'),
      action: t('onboarding.enableNotifications'),
      onPress: async () => {
        setLoading(true);
        const granted = await initializeNotifications();
        setNotificationsEnabled(granted);
        setLoading(false);
        setStep(3);
      },
    },
    {
      title: t('onboarding.notificationsTitle'),
      body: t('onboarding.notificationsBody'),
      action: t('onboarding.skip'),
      onPress: () => {
        completeOnboarding();
        router.replace('/(tabs)');
      },
    },
  ];

  const current = steps[step];

  return (
    <Screen>
      <View style={styles.container}>
        <Text variant="label" accent>
          {t('app.name')}
        </Text>
        <Text variant="hero" style={styles.title}>
          {current.title}
        </Text>
        <Text variant="body" muted style={styles.body}>
          {current.body}
        </Text>

        <View style={styles.dots}>
          {steps.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === step && styles.dotActive]}
            />
          ))}
        </View>

        <Button
          label={current.action}
          variant={step === 2 ? 'congregation' : 'primary'}
          loading={loading}
          onPress={current.onPress}
          style={styles.button}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  title: { marginTop: spacing.md, marginBottom: spacing.md },
  body: { marginBottom: spacing.xl },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9D4CB',
  },
  dotActive: {
    backgroundColor: '#0D5C63',
    width: 24,
  },
  button: { marginTop: spacing.md },
});
