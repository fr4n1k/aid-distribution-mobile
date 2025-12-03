import React from 'react';
import {
  FlatList,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import type { Distribution } from '../../types';
import { DistributionCard } from './DistributionCard';

interface DistributionListProps {
  distributions: Distribution[];
  loading: boolean;
  error: Error | null;
  onDistributionPress: (id: string) => void;
  onRefresh?: () => void;
  refreshing?: boolean;
}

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
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {error.message}</Text>
      </View>
    );
  }

  if (distributions.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No distributions found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={distributions}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <DistributionCard
          distribution={item}
          onPress={() => onDistributionPress(item.id)}
        />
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
  errorText: {
    color: '#ef4444',
    fontSize: 16,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 16,
  },
});
