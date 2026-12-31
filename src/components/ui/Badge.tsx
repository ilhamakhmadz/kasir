import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export function Badge({ tone = 'neutral', label }: { tone?: Tone; label: string }) {
  const { colors, radius } = useTheme();
  const map: Record<Tone, string> = {
    neutral: colors.textMuted,
    success: colors.accent,
    warning: colors.warning,
    danger: colors.danger,
    info: colors.primary,
  };
  const color = map[tone];
  return (
    <View
      style={[
        styles.base,
        { borderColor: color, backgroundColor: `${color}1A`, borderRadius: radius.pill },
      ]}
    >
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 12, fontWeight: '700' },
});
