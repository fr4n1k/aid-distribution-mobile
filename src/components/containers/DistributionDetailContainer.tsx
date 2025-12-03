import { useDistributionDetail } from '../../hooks';
import { DistributionDetailView } from '../presentation/DistributionDetailView';

export const DistributionDetailContainer = ({ distributionId }: { distributionId: string }) => {
  const { distribution, loading, error, refresh } = useDistributionDetail(distributionId);

  return (
    <DistributionDetailView
      distribution={distribution}
      loading={loading}
      error={error}
      onRefresh={refresh}
      refreshing={loading}
    />
  );
};
