import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useColorScheme } from 'react-native';
import { initI18n } from '@/i18n';
import { useSettingsStore } from '@/stores/settingsStore';
import { initializeNotifications } from '@/services/notifications/congregationScheduler';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme();
  const language = useSettingsStore((s) => s.language);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      initI18n(language);
      await initializeNotifications();
      setReady(true);
      await SplashScreen.hideAsync();
    }
    void prepare();
  }, [language]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="qibla"
          options={{ headerShown: true, presentation: 'card' }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
