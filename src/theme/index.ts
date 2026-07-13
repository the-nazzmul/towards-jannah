/**
 * Towards Jannah — Design tokens
 * All colors live here so the palette can be changed in one place.
 */

export const palette = {
  primary: '#0D5C63',
  primaryLight: '#1A8A94',
  primaryDark: '#084248',

  accent: '#C9A227',
  accentLight: '#E8C547',
  accentMuted: '#A68B1F',

  background: '#F7F5F0',
  surface: '#FFFFFF',
  surfaceMuted: '#EDE9E1',
  border: '#D9D4CB',

  backgroundDark: '#0F1419',
  surfaceDark: '#1A2229',
  surfaceMutedDark: '#242D36',
  borderDark: '#2E3A45',

  textPrimary: '#1A1F23',
  textSecondary: '#5C6670',
  textTertiary: '#8A939C',
  textInverse: '#FFFFFF',

  textPrimaryDark: '#F0EDE8',
  textSecondaryDark: '#9CA8B3',
  textTertiaryDark: '#6B7785',

  success: '#2D6A4F',
  warning: '#D4A017',
  error: '#C44536',

  /** Highlight for congregation — the app's primary purpose */
  congregation: '#0D5C63',
  congregationGlow: '#1A8A9433',
  adhan: '#5C6670',

  overlay: 'rgba(15, 20, 25, 0.45)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    hero: 36,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export type ColorScheme = 'light' | 'dark';

export function getTheme(scheme: ColorScheme) {
  const isDark = scheme === 'dark';
  return {
    palette,
    spacing,
    radius,
    typography,
    colors: {
      primary: palette.primary,
      primaryLight: palette.primaryLight,
      accent: palette.accent,
      background: isDark ? palette.backgroundDark : palette.background,
      surface: isDark ? palette.surfaceDark : palette.surface,
      surfaceMuted: isDark ? palette.surfaceMutedDark : palette.surfaceMuted,
      border: isDark ? palette.borderDark : palette.border,
      text: isDark ? palette.textPrimaryDark : palette.textPrimary,
      textSecondary: isDark ? palette.textSecondaryDark : palette.textSecondary,
      textTertiary: isDark ? palette.textTertiaryDark : palette.textTertiary,
      textInverse: palette.textInverse,
      success: palette.success,
      warning: palette.warning,
      error: palette.error,
      congregation: palette.congregation,
      congregationGlow: palette.congregationGlow,
      adhan: palette.adhan,
      overlay: palette.overlay,
    },
    isDark,
  };
}

export type Theme = ReturnType<typeof getTheme>;
