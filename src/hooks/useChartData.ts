import { useState, useEffect } from 'react';
import { mockDistributions } from '../api/mockData';

/**
 * Custom hook for managing chart data derived from distributions.
 * Aggregates distribution data for visualization in charts,
 * including status breakdown and time series data.
 *
 * @returns Object containing status data, time series data, and loading state
 *
 * @example
 * ```tsx
 * const { statusData, timeSeriesData, loading } = useChartData();
 *
 * if (loading) return <Spinner />;
 *
 * return (
 *   <>
 *     <PieChart data={statusData} />
 *     <LineChart data={timeSeriesData} />
 *   </>
 * );
 * ```
 */
export const useChartData = () => {
  const [statusData, setStatusData] = useState<Array<{ status: string; count: number }>>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<Array<{ date: string; count: number }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    // Aggregate distributions by status
    const statusCounts: Record<string, number> = {};
    mockDistributions.forEach((d) => {
      statusCounts[d.status] = (statusCounts[d.status] || 0) + 1;
    });
    const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
    }));

    // Aggregate distributions by month for time series
    const dateCounts: Record<string, number> = {};
    mockDistributions.forEach((d) => {
      const month = d.date.substring(0, 7); // Extract YYYY-MM
      dateCounts[month] = (dateCounts[month] || 0) + 1;
    });
    const timeData = Object.entries(dateCounts)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    setStatusData(statusChartData);
    setTimeSeriesData(timeData);
    setLoading(false);
  }, []);

  return { statusData, timeSeriesData, loading };
};
