import { useChartData } from '../../hooks';
import { ChartsView } from '../presentation/ChartsView';

export const ChartsContainer = () => {
  const { statusData, timeSeriesData, loading } = useChartData();

  return <ChartsView statusData={statusData} timeSeriesData={timeSeriesData} loading={loading} />;
};
