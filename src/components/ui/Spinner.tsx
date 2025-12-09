// src/components/ui/Spinner.tsx

import { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewProps, Easing } from 'react-native';
import { Text } from './Text';

/**
 * Sizes available for spinner
 */
type SpinnerSize = 'sm' | 'md' | 'lg';

/**
 * Props for Spinner component
 */
interface SpinnerProps extends ViewProps {
  /** Spinner size */
  size?: SpinnerSize;
  /** Text for accessibility */
  label?: string;
  /** Show label text below spinner */
  showLabel?: boolean;
  /** Color of the spinner */
  color?: string;
}

/**
 * Reusable spinner/loader component for loading states.
 * Includes accessibility attributes for screen readers.
 *
 * @example
 * <Spinner size="md" />
 * <Spinner size="lg" label="Loading distributions..." showLabel />
 */
export function Spinner({
  size = 'md',
  label = 'Loading...',
  showLabel = false,
  color = '#3B82F6',
  style,
  ...rest
}: SpinnerProps) {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spin = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    spin.start();

    return () => spin.stop();
  }, [spinValue]);

  const rotate = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Map sizes
  const sizeValues = {
    sm: 16,
    md: 32,
    lg: 48,
  };

  const borderWidth = {
    sm: 2,
    md: 3,
    lg: 4,
  };

  const spinnerSize = sizeValues[size];
  const spinnerBorderWidth = borderWidth[size];

  return (
    <View
      style={[styles.container, style]}
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      {...rest}
    >
      <Animated.View
        style={[
          styles.spinner,
          {
            width: spinnerSize,
            height: spinnerSize,
            borderRadius: spinnerSize / 2,
            borderWidth: spinnerBorderWidth,
            borderColor: `${color}20`, // 20% opacity
            borderTopColor: color,
            transform: [{ rotate }],
          },
        ]}
      />
      {showLabel && (
        <Text variant="caption" style={styles.label}>
          {label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    // borderWidth and borderRadius are set dynamically
  },
  label: {
    marginTop: 8,
    textAlign: 'center',
  },
});
