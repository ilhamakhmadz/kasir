import { useColorScheme } from 'react-native';

import {
  darkColors,
  lightColors,
  radius,
  spacing,
  touch,
  typography,
  type AppColors,
} from './tokens';

export * from './tokens';

export function useTheme() {
  const scheme = useColorScheme();
  const colors: AppColors = scheme === 'dark' ? darkColors : lightColors;
  return { colors, scheme, spacing, radius, touch, typography };
}
