import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui';
import { useTheme } from '@/theme';

/**
 * Placeholder onboarding. Modul onboarding + pembuatan owner + KDF kredensial
 * diimplementasikan penuh pada §8 Fase 02.
 */
export default function OnboardingScreen() {
  const { colors, spacing, typography } = useTheme();
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
      <View style={{ padding: spacing.lg }}>
        <Text style={[styles.heading, { color: colors.text, fontSize: typography.title }]}>
          Universal POS
        </Text>
        <Card style={{ marginTop: spacing.lg }}>
          <Text style={{ color: colors.text, fontSize: typography.subtitle, fontWeight: '700' }}>
            Fondasi siap
          </Text>
          <Text style={{ color: colors.textMuted, marginTop: spacing.xs, lineHeight: 22 }}>
            Database lokal &amp; migrasi inti berhasil dijalankan. Konfigurasi usaha,
            akun owner, dan login akan dibangun pada Fase 02.
          </Text>
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  heading: { fontWeight: '800' },
});
