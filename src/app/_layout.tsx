import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useBootstrapStore } from '@/stores/bootstrap.store';
import { useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const { colors } = useTheme();
  const status = useBootstrapStore((s) => s.status);
  const run = useBootstrapStore((s) => s.run);

  // Bootstrap DB + migrasi sekali saat cold launch (§8 Fase 01).
  useEffect(() => {
    if (status === 'idle') void run();
  }, [status, run]);

  // Tahan splash sampai DB siap/berhasil, lalu lepas.
  useEffect(() => {
    if (status === 'ready' || status === 'error') {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [status]);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </SafeAreaProvider>
  );
}
