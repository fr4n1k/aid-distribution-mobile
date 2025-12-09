import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import type { Distribution } from '../../types';
import { Card, Text, Badge, BadgeVariant } from '../ui';

/**
 * Props for the DistributionCard component
 */
interface DistributionCardProps {
  /** The distribution data to display */
  distribution: Distribution;
  /** Callback function when the card is pressed */
  onPress: () => void;
}

/**
 * Card component that displays a summary of a distribution.
 * Shows region, status, date, aid type, beneficiaries count, and delivery channel.
 * Clickable to navigate to the distribution details.
 *
 * @example
 * ```tsx
 * <DistributionCard
 *   distribution={distribution}
 *   onPress={() => navigate(`/distribution/${distribution.id}`)}
 * />
 * ```
 */
export const DistributionCard: React.FC<DistributionCardProps> = ({
  distribution,
  onPress,
}) => {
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
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card padding="none" style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.header}>
            <Text variant="h3" style={styles.region}>
              {distribution.region}
            </Text>
            <Badge variant={getStatusVariant(distribution.status)} size="md">
              {distribution.status}
            </Badge>
          </View>

          <View style={styles.row}>
            <Text variant="label" color="#6b7280">
              Date:
            </Text>
            <Text variant="body" weight="medium">
              {new Date(distribution.date).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="label" color="#6b7280">
              Aid Type:
            </Text>
            <Text variant="body" weight="medium">
              {distribution.aidType}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="label" color="#6b7280">
              Beneficiaries:
            </Text>
            <Text variant="body" weight="medium">
              {distribution.beneficiaries.toLocaleString()}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="label" color="#6b7280">
              Channel:
            </Text>
            <Text variant="body" weight="medium">
              {distribution.deliveryChannel}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  cardContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  region: {
    flex: 1,
    marginRight: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
});
