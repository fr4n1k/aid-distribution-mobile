import { useDistributions } from '../../hooks';
import { DistributionList } from '../presentation/DistributionList';

/**
 * Props for the DistributionListContainer component
 */
interface DistributionListContainerProps {
  /** Callback function when a distribution is pressed */
  onDistributionPress: (id: string) => void;
}

/**
 * Container component for the distribution list.
 * Manages data fetching and state through the useDistributions hook,
 * and passes the data to the DistributionList presentation component.
 *
 * @example
 * ```tsx
 * <DistributionListContainer
 *   onDistributionPress={(id) => navigate(`/distribution/${id}`)}
 * />
 * ```
 */
export const DistributionListContainer = ({ onDistributionPress }: DistributionListContainerProps) => {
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
