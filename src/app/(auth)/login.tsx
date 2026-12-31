import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui';
import { useTheme } from '@/theme';

/** Placeholder login/lock. Auth lokal + KDF + lockout menyusul Fase 02. */
export default function LoginScreen() {
  const { colors, spacing, typography } = useTheme();
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
      <View style={{ padding: spacing.lg }}>
        <Card>
          <Text style={{ color: colors.text, fontSize: typography.subtitle, fontWeight: '700' }}>
            Login lokal
          </Text>
          <Text style={{ color: colors.textMuted, marginTop: spacing.xs, lineHeight: 22 }}>
            Pilih kasir, masukkan PIN, biometrik opsional. Dibangun pada Fase 02.
          </Text>
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
