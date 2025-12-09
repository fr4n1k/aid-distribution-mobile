import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import type { Distribution } from '../../types';
import { Card, Text, Badge, Spinner, BadgeVariant } from '../ui';

/**
 * Props for the DistributionDetailView component
 */
interface DistributionDetailViewProps {
  /** The distribution data to display, or null if not loaded */
  distribution: Distribution | null;
  /** Loading state indicator */
  loading: boolean;
  /** Error object if the request failed */
  error: Error | null;
  /** Optional callback for pull-to-refresh */
  onRefresh?: () => void;
  /** Refreshing state indicator */
  refreshing?: boolean;
}

/**
 * Detailed view component for a single distribution.
 * Displays comprehensive information including region, date, status,
 * aid type, delivery channel, total beneficiaries, and beneficiary list.
 * Handles loading, error, and not-found states.
 * Supports pull-to-refresh functionality.
 *
 * @example
 * ```tsx
 * <DistributionDetailView
 *   distribution={distribution}
 *   loading={false}
 *   error={null}
 *   onRefresh={handleRefresh}
 *   refreshing={isRefreshing}
 * />
 * ```
 */
export const DistributionDetailView = ({
  distribution,
  loading,
  error,
  onRefresh,
  refreshing = false,
}: DistributionDetailViewProps) => {
  if (loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <Spinner size="lg" label="Loading distribution..." showLabel />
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

  if (!distribution) {
    return (
      <View style={styles.centered}>
        <Text variant="body" color="#ef4444">
          Distribution not found
        </Text>
      </View>
    );
  }

  /**
   * Maps a distribution status to the corresponding Badge variant
   * @param status - The distribution status string
   * @returns The Badge variant that matches the status
   */
  const getStatusVariant = (status: string): BadgeVariant => {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'In Progress':
        return 'warning';
      case 'Planned':
        return 'info';
      case 'Cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3b82f6']} />
        ) : undefined
      }
    >
      <View style={styles.content}>
        <Text variant="h2" style={styles.title}>
          Distribution Details
        </Text>

        <Card padding="md" style={styles.card}>
          <Text variant="caption" style={styles.label}>
            REGION
          </Text>
          <Text variant="h3">{distribution.region}</Text>
        </Card>

        <Card padding="md" style={styles.card}>
          <Text variant="caption" style={styles.label}>
            DATE
          </Text>
          <Text variant="body" weight="medium">
            {new Date(distribution.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </Card>

        <Card padding="md" style={styles.card}>
          <Text variant="caption" style={styles.label}>
            STATUS
          </Text>
          <Badge variant={getStatusVariant(distribution.status)} size="lg">
            {distribution.status}
          </Badge>
        </Card>

        <View style={styles.row}>
          <Card padding="md" style={styles.halfCard}>
            <Text variant="caption" style={styles.label}>
              AID TYPE
            </Text>
            <Text variant="body" weight="medium">
              {distribution.aidType}
            </Text>
          </Card>

          <Card padding="md" style={styles.halfCard}>
            <Text variant="caption" style={styles.label}>
              DELIVERY CHANNEL
            </Text>
            <Text variant="body" weight="medium">
              {distribution.deliveryChannel}
            </Text>
          </Card>
        </View>

        <Card padding="md" style={styles.card}>
          <Text variant="caption" style={styles.label}>
            TOTAL BENEFICIARIES
          </Text>
          <Text variant="h1" style={styles.largeValue}>
            {distribution.beneficiaries.toLocaleString()}
          </Text>
        </Card>

        <Card padding="md" style={styles.card}>
          <Text variant="h3" style={styles.sectionTitle}>
            Beneficiaries
          </Text>
          {distribution.beneficiaryList && distribution.beneficiaryList.length > 0 ? (
            distribution.beneficiaryList.map((beneficiary) => (
              <View key={beneficiary.id} style={styles.beneficiaryItem}>
                <Text variant="body" weight="medium">
                  {beneficiary.name}
                </Text>
                <Text variant="caption" color="#6b7280">
                  {beneficiary.id}
                </Text>
              </View>
            ))
          ) : (
            <Text variant="body" color="#6b7280" style={styles.emptyText}>
              No beneficiaries listed
            </Text>
          )}
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 24,
  },
  card: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  halfCard: {
    flex: 1,
  },
  label: {
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  largeValue: {
    marginTop: 4,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  beneficiaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  emptyText: {
    fontStyle: 'italic',
  },
});
