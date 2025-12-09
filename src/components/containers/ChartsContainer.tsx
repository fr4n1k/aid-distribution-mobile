import { useChartData } from '../../hooks';
import { ChartsView } from '../presentation/ChartsView';

/**
 * Container component for the charts view.
 * Manages data fetching and state through the useChartData hook,
 * and passes the data to the ChartsView presentation component.
 * Displays distribution statistics including status breakdown and time series data.
 *
 * @example
 * ```tsx
 * <ChartsContainer />
 * ```
 */
export const ChartsContainer = () => {
  const { statusData, timeSeriesData, loading } = useChartData();

  return <ChartsView statusData={statusData} timeSeriesData={timeSeriesData} loading={loading} />;
};
