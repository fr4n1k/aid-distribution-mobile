import React from 'react';
import { FlatList, View, StyleSheet, RefreshControl } from 'react-native';
import type { Distribution } from '../../types';
import { DistributionCard } from './DistributionCard';
import { Text, Spinner } from '../ui';

/**
 * Props for the DistributionList component
 */
interface DistributionListProps {
  /** Array of distributions to display */
  distributions: Distribution[];
  /** Loading state indicator */
  loading: boolean;
  /** Error object if the request failed */
  error: Error | null;
  /** Callback when a distribution card is pressed */
  onDistributionPress: (id: string) => void;
  /** Optional callback for pull-to-refresh */
  onRefresh?: () => void;
  /** Refreshing state indicator */
  refreshing?: boolean;
}

/**
 * List component that displays multiple distribution cards.
 * Handles loading, error, and empty states.
 * Supports pull-to-refresh functionality.
 *
 * @example
 * ```tsx
 * <DistributionList
 *   distributions={distributions}
 *   loading={false}
 *   error={null}
 *   onDistributionPress={(id) => navigate(`/distribution/${id}`)}
 *   onRefresh={handleRefresh}
 *   refreshing={isRefreshing}
 * />
 * ```
 */
export const DistributionList: React.FC<DistributionListProps> = ({
  distributions,
  loading,
  error,
  onDistributionPress,
  onRefresh,
  refreshing = false,
}) => {
  if (loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <Spinner size="lg" label="Loading distributions..." showLabel />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text variant="body" color="#ef4444">
          Error: {error.message}
        </Text>
      </View>
    );
  }

  if (distributions.length === 0) {
    return (
      <View style={styles.centered}>
        <Text variant="body" color="#6b7280">
          No distributions found
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={distributions}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <DistributionCard distribution={item} onPress={() => onDistributionPress(item.id)} />
      )}
      contentContainerStyle={styles.listContent}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3b82f6']} />
        ) : undefined
      }
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: 8,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
