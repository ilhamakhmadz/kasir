import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/ui';
import { useBootstrapStore } from '@/stores/bootstrap.store';

/**
 * Gerbang root: menunggu bootstrap DB, lalu mengarahkan tanpa loop.
 * - loading -> splash/progress
 * - error   -> pesan aman + retry
 * - ready & !onboarded -> onboarding
 * - ready & onboarded  -> dashboard (auth penuh menyusul Fase 02)
 */
export default function Index() {
  const status = useBootstrapStore((s) => s.status);
  const onboarded = useBootstrapStore((s) => s.onboarded);
  const error = useBootstrapStore((s) => s.error);
  const retry = useBootstrapStore((s) => s.retry);

  if (status === 'idle' || status === 'loading') {
    return (
      <View style={styles.fill}>
        <LoadingState message="Menyiapkan data kasir…" />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.fill}>
        <ErrorState message={error ?? 'Gagal membuka database.'} onRetry={retry} />
      </View>
    );
  }

  return <Redirect href={onboarded ? '/(main)/dashboard' : '/(auth)/onboarding'} />;
}

const styles = StyleSheet.create({
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
