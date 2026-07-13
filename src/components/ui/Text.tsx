import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { typography } from '@/theme';

type Variant = 'hero' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';

type AppTextProps = RNTextProps & {
  variant?: Variant;
  muted?: boolean;
  accent?: boolean;
  congregation?: boolean;
};

export function Text({
  variant = 'body',
  muted = false,
  accent = false,
  congregation = false,
  style,
  ...props
}: AppTextProps) {
  const theme = useTheme();

  let color: string = theme.colors.text;
  if (muted) color = theme.colors.textSecondary;
  if (accent) color = theme.colors.accent;
  if (congregation) color = theme.colors.congregation;

  return (
    <RNText
      style={[
        styles.base,
        variantStyles[variant],
        { color },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    fontWeight: typography.weights.regular,
  },
});

const variantStyles = StyleSheet.create({
  hero: { fontSize: typography.sizes.hero, fontWeight: typography.weights.bold, lineHeight: 42 },
  title: { fontSize: typography.sizes.xl, fontWeight: typography.weights.semibold },
  subtitle: { fontSize: typography.sizes.lg, fontWeight: typography.weights.medium },
  body: { fontSize: typography.sizes.md, lineHeight: 24 },
  caption: { fontSize: typography.sizes.sm, lineHeight: 20 },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
