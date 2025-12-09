import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { PieChart, LineChart } from 'react-native-chart-kit';
import { Card, Text, Spinner } from '../ui';

/**
 * Props for the ChartsView component
 */
interface ChartsViewProps {
  /** Array of status data for the pie chart */
  statusData: Array<{ status: string; count: number }>;
  /** Array of time series data for the line chart */
  timeSeriesData: Array<{ date: string; count: number }>;
  /** Loading state indicator */
  loading: boolean;
}

/** Window width used for responsive chart sizing */
const { width } = Dimensions.get('window');

/**
 * Charts view component that displays distribution statistics.
 * Shows a pie chart for distributions by status and a line chart
 * for distributions over time. Handles loading and empty states.
 *
 * @example
 * ```tsx
 * <ChartsView
 *   statusData={[
 *     { status: 'Completed', count: 10 },
 *     { status: 'In Progress', count: 5 }
 *   ]}
 *   timeSeriesData={[
 *     { date: '2024-01-01', count: 5 },
 *     { date: '2024-02-01', count: 8 }
 *   ]}
 *   loading={false}
 * />
 * ```
 */
export const ChartsView = ({ statusData, timeSeriesData, loading }: ChartsViewProps) => {
  if (loading) {
    return (
      <View style={styles.centered}>
        <Spinner size="lg" label="Loading charts..." showLabel />
      </View>
    );
  }

  const statusColors: { [key: string]: string } = {
    Planned: '#3b82f6',
    'In Progress': '#f59e0b',
    Completed: '#10b981',
    Cancelled: '#ef4444',
  };

  const pieData = statusData.map((item) => ({
    name: item.status,
    population: item.count,
    color: statusColors[item.status] || '#6b7280',
    legendFontColor: '#111827',
    legendFontSize: 14,
  }));

  const lineChartData = {
    labels: timeSeriesData.map((item) => {
      const date = new Date(item.date);
      return `${date.getMonth() + 1}/${date.getFullYear().toString().slice(2)}`;
    }),
    datasets: [
      {
        data: timeSeriesData.map((item) => item.count),
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#3b82f6',
    },
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="h2" style={styles.title}>
          Distribution Statistics
        </Text>

        <Card padding="md" style={styles.card}>
          <Text variant="h3" style={styles.chartTitle}>
            Distributions by Status
          </Text>
          <View style={styles.chartContainer}>
            {pieData.length > 0 ? (
              <PieChart
                data={pieData}
                width={width - 80}
                height={220}
                chartConfig={chartConfig}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            ) : (
              <Text variant="body" color="#6b7280" style={styles.noData}>
                No data available
              </Text>
            )}
          </View>
        </Card>

        <Card padding="md" style={styles.card}>
          <Text variant="h3" style={styles.chartTitle}>
            Distributions Over Time
          </Text>
          <View style={styles.chartContainer}>
            {timeSeriesData.length > 0 ? (
              <LineChart
                data={lineChartData}
                width={width - 80}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={{
                  marginVertical: 8,
                  borderRadius: 16,
                }}
              />
            ) : (
              <Text variant="body" color="#6b7280" style={styles.noData}>
                No data available
              </Text>
            )}
          </View>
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
  },
  title: {
    marginBottom: 24,
  },
  card: {
    marginBottom: 24,
  },
  chartTitle: {
    marginBottom: 16,
  },
  chartContainer: {
    alignItems: 'center',
  },
  noData: {
    fontStyle: 'italic',
    paddingVertical: 40,
  },
});
