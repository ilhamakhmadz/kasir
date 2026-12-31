import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui';
import { getSchemaVersion } from '@/db/database';
import { useTheme } from '@/theme';

/**
 * Placeholder dashboard. Membaca versi skema untuk membuktikan DB & migrasi
 * berjalan. KPI/omzet data nyata dibangun pada §8 Fase 06 (tanpa angka palsu).
 */
export default function DashboardScreen() {
  const { colors, spacing, typography } = useTheme();
  const [schemaVersion, setSchemaVersion] = useState<number | null>(null);

  useEffect(() => {
    getSchemaVersion()
      .then(setSchemaVersion)
      .catch(() => setSchemaVersion(-1));
  }, []);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
      <View style={{ padding: spacing.lg }}>
        <Text style={{ color: colors.text, fontSize: typography.title, fontWeight: '800' }}>
          Beranda
        </Text>
        <Card style={{ marginTop: spacing.lg }}>
          <Text style={{ color: colors.text, fontSize: typography.subtitle, fontWeight: '700' }}>
            Status database
          </Text>
          <Text style={{ color: colors.textMuted, marginTop: spacing.xs }}>
            Skema v{schemaVersion ?? '…'} · Local-first · Offline siap.
          </Text>
          <Text style={{ color: colors.textMuted, marginTop: spacing.xs, lineHeight: 22 }}>
            Laporan penjualan, stok, shift, dan KPI data nyata akan ditampilkan di sini
            (Fase 06).
          </Text>
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
