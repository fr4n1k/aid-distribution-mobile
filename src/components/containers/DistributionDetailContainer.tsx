import { useDistributionDetail } from '../../hooks';
import { DistributionDetailView } from '../presentation/DistributionDetailView';

/**
 * Props for the DistributionDetailContainer component
 */
interface DistributionDetailContainerProps {
  /** The ID of the distribution to display */
  distributionId: string;
}

/**
 * Container component for the distribution detail view.
 * Manages data fetching and state through the useDistributionDetail hook,
 * and passes the data to the DistributionDetailView presentation component.
 *
 * @example
 * ```tsx
 * <DistributionDetailContainer distributionId="123" />
 * ```
 */
export const DistributionDetailContainer = ({ distributionId }: DistributionDetailContainerProps) => {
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
