// src/components/ui/Text.tsx

import { ReactNode } from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';

/**
 * Variants available for Text component
 */
type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'label' | 'caption';

/**
 * Props for Text component
 */
interface TextProps extends RNTextProps {
  /** Text variant that determines the style */
  variant?: TextVariant;
  /** Text content */
  children: ReactNode;
  /** Text color (optional override) */
  color?: string;
  /** Font weight (optional override) */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

/**
 * Reusable text component with predefined variants.
 * Maintains typographic consistency throughout the application.
 *
 * @example
 * <Text variant="h1">Main Title</Text>
 * <Text variant="body" color="#666">Content</Text>
 */
export function Text({
  variant = 'body',
  children,
  color,
  weight,
  style,
  ...rest
}: TextProps) {
  // Map variants to styles
  const variantStyles = {
    h1: styles.h1,
    h2: styles.h2,
    h3: styles.h3,
    body: styles.body,
    label: styles.label,
    caption: styles.caption,
  };

  // Font weight mapping
  const weightStyles = weight ? {
    normal: { fontWeight: '400' as const },
    medium: { fontWeight: '500' as const },
    semibold: { fontWeight: '600' as const },
    bold: { fontWeight: '700' as const },
  }[weight] : undefined;

  return (
    <RNText
      style={[
        variantStyles[variant],
        color && { color },
        weightStyles,
        style
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827', // gray-900
    lineHeight: 34,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1F2937', // gray-800
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937', // gray-800
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: '#374151', // gray-700
    lineHeight: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151', // gray-700
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6B7280', // gray-500
    lineHeight: 16,
  },
});
