import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useLocationStore } from '@/stores/locationStore';
import {
  subscribeToCompass,
  calculateQiblaBearing,
  type QiblaReading,
} from '@/services/qibla/qiblaService';
import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme';

export default function QiblaScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const coords = useLocationStore((s) => s.coords);
  const [reading, setReading] = useState<QiblaReading | null>(null);

  useEffect(() => {
    if (!coords) return;
    return subscribeToCompass(
      setReading,
      coords.latitude,
      coords.longitude
    );
  }, [coords]);

  const bearing = coords
    ? Math.round(calculateQiblaBearing(coords.latitude, coords.longitude))
    : 0;

  if (!coords) {
    return (
      <>
        <Stack.Screen options={{ title: t('qibla.title') }} />
        <Screen>
          <Text>{t('qibla.noLocation')}</Text>
        </Screen>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: t('qibla.title') }} />
      <Screen>
        <View style={styles.compassContainer}>
          <View
            style={[
              styles.compass,
              { borderColor: theme.colors.congregation },
            ]}
          >
            <View
              style={[
                styles.needle,
                {
                  transform: [
                    { rotate: `${reading?.relativeAngle ?? 0}deg` },
                  ],
                  backgroundColor: theme.colors.accent,
                },
              ]}
            />
            <Text style={styles.north}>N</Text>
          </View>
        </View>

        <Text variant="title" style={styles.center}>
          {t('qibla.bearing', { degrees: bearing })}
        </Text>

        {reading?.accuracy === 'low' && (
          <Text variant="caption" muted style={styles.center}>
            {t('qibla.calibrate')}
          </Text>
        )}
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  compassContainer: { alignItems: 'center', marginVertical: spacing.xxl },
  compass: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  needle: {
    position: 'absolute',
    width: 4,
    height: 100,
    borderRadius: 2,
    top: 20,
  },
  north: {
    position: 'absolute',
    top: 12,
    fontWeight: '700',
    fontSize: 16,
  },
  center: { textAlign: 'center', marginTop: spacing.md },
});
