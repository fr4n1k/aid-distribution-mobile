import { useDistributions } from '../../hooks';
import { DistributionList } from '../presentation/DistributionList';

export const DistributionListContainer = ({ onDistributionPress }: { onDistributionPress: (id: string) => void }) => {
  const { distributions, loading, error, refresh } = useDistributions();

  return (
    <DistributionList
      distributions={distributions}
      loading={loading}
      error={error}
      onDistributionPress={onDistributionPress}
      onRefresh={refresh}
      refreshing={loading}
    />
  );
};
