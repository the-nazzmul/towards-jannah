import { View, type ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing } from '@/theme';

type CardProps = ViewProps & {
  elevated?: boolean;
  highlight?: boolean;
};

export function Card({
  children,
  elevated = false,
  highlight = false,
  style,
  ...props
}: CardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: highlight ? theme.colors.congregation : theme.colors.border,
          borderWidth: highlight ? 2 : 1,
        },
        elevated && styles.elevated,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
});
