/**
 * Design token POS.
 * Mengikuti §5.1 PANDUAN. Semua nilai finansial dirender sebagai integer rupiah.
 * Warna tidak menjadi satu-satunya indikator status.
 */

export const palette = {
  primary: '#208A8A',
  accent: '#0DB077',
  primaryDark: '#07363D',
  danger: '#DC2626',
  warning: '#B45309',
  muted: '#64748B',
  border: '#DDE7E7',
} as const;

export const lightColors = {
  background: '#F7F9F9',
  surface: '#FFFFFF',
  text: '#19343A',
  textMuted: palette.muted,
  border: palette.border,
  primary: palette.primary,
  primaryDark: palette.primaryDark,
  accent: palette.accent,
  danger: palette.danger,
  warning: palette.warning,
  onPrimary: '#FFFFFF',
} as const;

export const darkColors = {
  background: '#0B1B1E',
  surface: '#12262A',
  text: '#E6F0F0',
  textMuted: '#93A5A5',
  border: '#1F3A3F',
  primary: palette.primary,
  primaryDark: palette.primaryDark,
  accent: palette.accent,
  danger: '#F87171',
  warning: '#FBBF24',
  onPrimary: '#FFFFFF',
} as const;

/** Struktur warna tema; light & dark memenuhi bentuk ini. */
export interface AppColors {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryDark: string;
  accent: string;
  danger: string;
  warning: string;
  onPrimary: string;
}

/** Sistem spacing 4/8/12/16/24/32 (§5.1). */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

/** Area sentuh minimal 48dp (§5.1). */
export const touch = {
  min: 48,
} as const;

export const typography = {
  title: 22,
  subtitle: 17,
  body: 15,
  caption: 13,
} as const;
