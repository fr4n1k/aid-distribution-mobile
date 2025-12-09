// src/components/ui/Card.tsx

import { ReactNode } from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Text } from './Text';

/**
 * Props for Card component
 */
interface CardProps extends ViewProps {
  /** Card content */
  children: ReactNode;
  /** Optional card title */
  title?: string;
  /** Show shadow */
  shadow?: boolean;
  /** Content padding */
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Reusable container component for grouping content.
 * Provides consistent styles with borders, shadow, and optional padding.
 *
 * @example
 * <Card title="Distribution Details">
 *   <Text>Content here</Text>
 * </Card>
 *
 * @example
 * <Card shadow={false} padding="lg">
 *   <CustomContent />
 * </Card>
 */
export function Card({
  children,
  title,
  style,
  shadow = true,
  padding = 'md',
  ...rest
}: CardProps) {
  // Map padding values
  const paddingStyles = {
    none: styles.paddingNone,
    sm: styles.paddingSm,
    md: styles.paddingMd,
    lg: styles.paddingLg,
  };

  return (
    <View
      style={[
        styles.base,
        shadow && styles.shadow,
        style
      ]}
      {...rest}
    >
      {title && (
        <View style={styles.header}>
          <Text variant="h3">{title}</Text>
        </View>
      )}
      <View style={paddingStyles[padding]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB', // gray-200
  },
  shadow: {
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    // Android shadow
    elevation: 3,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB', // gray-200
  },
  paddingNone: {
    padding: 0,
  },
  paddingSm: {
    padding: 16,
  },
  paddingMd: {
    padding: 24,
  },
  paddingLg: {
    padding: 32,
  },
});
