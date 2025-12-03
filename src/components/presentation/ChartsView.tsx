import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Dimensions } from 'react-native';
import { PieChart, LineChart } from 'react-native-chart-kit';

interface ChartsViewProps {
  statusData: Array<{ status: string; count: number }>;
  timeSeriesData: Array<{ date: string; count: number }>;
  loading: boolean;
}

const { width } = Dimensions.get('window');

export const ChartsView = ({ statusData, timeSeriesData, loading }: ChartsViewProps) => {
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3b82f6" />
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
        <Text style={styles.title}>Distribution Statistics</Text>

        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Distributions by Status</Text>
          <View style={styles.chartContainer}>
            {pieData.length > 0 ? (
              <PieChart
                data={pieData}
                width={width - 32}
                height={220}
                chartConfig={chartConfig}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            ) : (
              <Text style={styles.noData}>No data available</Text>
            )}
          </View>
        </View>

        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Distributions Over Time</Text>
          <View style={styles.chartContainer}>
            {timeSeriesData.length > 0 ? (
              <LineChart
                data={lineChartData}
                width={width - 64}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={{
                  marginVertical: 8,
                  borderRadius: 16,
                }}
              />
            ) : (
              <Text style={styles.noData}>No data available</Text>
            )}
          </View>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  chartSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  chartContainer: {
    alignItems: 'center',
  },
  legend: {
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#111827',
  },
  noData: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    paddingVertical: 40,
  },
});
