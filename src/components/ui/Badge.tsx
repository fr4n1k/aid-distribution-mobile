// src/components/ui/Badge.tsx

import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Text } from './Text';

/**
 * Color variants available for badge
 */
export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'default';

/**
 * Sizes available for badge
 */
export type BadgeSize = 'sm' | 'md' | 'lg';

/**
 * Props for Badge component
 */
interface BadgeProps extends ViewProps {
  /** Badge content */
  children: React.ReactNode;
  /** Badge color variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: BadgeSize;
}

/**
 * Reusable badge component to display status labels.
 * Supports different color variants and sizes.
 *
 * @example
 * <Badge variant="success">Completed</Badge>
 * <Badge variant="warning" size="sm">In Progress</Badge>
 * <Badge variant="error">Cancelled</Badge>
 */
export function Badge({
  children,
  variant = 'default',
  size = 'md',
  style,
  ...rest
}: BadgeProps) {
  // Map variants to colors
  const variantStyles = {
    success: styles.success,
    warning: styles.warning,
    error: styles.error,
    info: styles.info,
    default: styles.default,
  };

  // Map sizes
  const sizeStyles = {
    sm: styles.sm,
    md: styles.md,
    lg: styles.lg,
  };

  // Font sizes for each size variant
  const fontSizes = {
    sm: 10,
    md: 12,
    lg: 14,
  };

  return (
    <View
      style={[
        styles.base,
        variantStyles[variant],
        sizeStyles[size],
        style
      ]}
      {...rest}
    >
      <Text
        variant="caption"
        weight="semibold"
        color="#FFFFFF"
        style={{ fontSize: fontSizes[size] }}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Variants
  success: {
    backgroundColor: '#10B981', // green-500
  },
  warning: {
    backgroundColor: '#F59E0B', // amber-500
  },
  error: {
    backgroundColor: '#EF4444', // red-500
  },
  info: {
    backgroundColor: '#3B82F6', // blue-500
  },
  default: {
    backgroundColor: '#6B7280', // gray-500
  },
  // Sizes
  sm: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  lg: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
