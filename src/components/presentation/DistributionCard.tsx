import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { Distribution } from '../../types';

interface DistributionCardProps {
  distribution: Distribution;
  onPress: () => void;
}

export const DistributionCard: React.FC<DistributionCardProps> = ({
  distribution,
  onPress,
}) => {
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
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.region}>{distribution.region}</Text>
        <View
          style={[styles.statusBadge, { backgroundColor: getStatusColor(distribution.status) }]}
        >
          <Text style={styles.statusText}>{distribution.status}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>{new Date(distribution.date).toLocaleDateString()}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Aid Type:</Text>
        <Text style={styles.value}>{distribution.aidType}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Beneficiaries:</Text>
        <Text style={styles.value}>{distribution.beneficiaries.toLocaleString()}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Channel:</Text>
        <Text style={styles.value}>{distribution.deliveryChannel}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  region: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
  },
  value: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
});
