import { useState, useEffect } from 'react';
import { mockDistributions } from '../api/mockData';

export const useChartData = () => {
  const [statusData, setStatusData] = useState<Array<{ status: string; count: number }>>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<Array<{ date: string; count: number }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const statusCounts: Record<string, number> = {};
    mockDistributions.forEach(d => {
      statusCounts[d.status] = (statusCounts[d.status] || 0) + 1;
    });
    const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({ status, count }));

    const dateCounts: Record<string, number> = {};
    mockDistributions.forEach(d => {
      const month = d.date.substring(0, 7);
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
