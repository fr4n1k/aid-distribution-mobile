import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import type { Distribution } from '../../types';

interface DistributionDetailViewProps {
  distribution: Distribution | null;
  loading: boolean;
  error: Error | null;
  onRefresh?: () => void;
  refreshing?: boolean;
}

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

  if (!distribution) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Distribution not found</Text>
      </View>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return '#10b981';
      case 'In Progress':
        return '#f59e0b';
      case 'Planned':
        return '#3b82f6';
      case 'Cancelled':
        return '#ef4444';
      default:
        return '#6b7280';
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
        <Text style={styles.title}>Distribution Details</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Region</Text>
          <Text style={styles.value}>{distribution.region}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>
            {new Date(distribution.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Status</Text>
          <View
            style={[styles.statusBadge, { backgroundColor: getStatusColor(distribution.status) }]}
          >
            <Text style={styles.statusText}>{distribution.status}</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.halfSection}>
            <Text style={styles.label}>Aid Type</Text>
            <Text style={styles.value}>{distribution.aidType}</Text>
          </View>

          <View style={styles.halfSection}>
            <Text style={styles.label}>Delivery Channel</Text>
            <Text style={styles.value}>{distribution.deliveryChannel}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Total Beneficiaries</Text>
          <Text style={styles.largeValue}>{distribution.beneficiaries.toLocaleString()}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Beneficiaries</Text>
          {distribution.beneficiaryList && distribution.beneficiaryList.length > 0 ? (
            distribution.beneficiaryList.map((beneficiary) => (
              <View key={beneficiary.id} style={styles.beneficiaryItem}>
                <Text style={styles.beneficiaryName}>{beneficiary.name}</Text>
                <Text style={styles.beneficiaryId}>{beneficiary.id}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No beneficiaries listed</Text>
          )}
        </View>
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
  errorText: {
    color: '#ef4444',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  halfSection: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  largeValue: {
    fontSize: 32,
    color: '#111827',
    fontWeight: 'bold',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  beneficiaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  beneficiaryName: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  beneficiaryId: {
    fontSize: 12,
    color: '#6b7280',
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
});
