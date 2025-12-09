import { useState, useEffect } from 'react';
import type { Distribution } from '../types';
import { api } from '../api';

/**
 * Filters that can be applied to the distributions list
 */
interface DistributionFilters {
  /** Filter by region name */
  region?: string;
  /** Filter by distribution status */
  status?: string;
}

/**
 * Custom hook for managing distributions data.
 * Fetches distributions from the API with optional filtering,
 * and provides loading, error states, and refresh functionality.
 *
 * @param initialFilters - Optional initial filter values
 * @returns Object containing distributions data, loading state, error state, filters, and helper functions
 *
 * @example
 * ```tsx
 * const { distributions, loading, error, setFilters, refresh } = useDistributions();
 *
 * // With initial filters
 * const { distributions } = useDistributions({ region: 'North America' });
 * ```
 */
export const useDistributions = (initialFilters?: DistributionFilters) => {
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [filters, setFilters] = useState(initialFilters || {});

  useEffect(() => {
    /**
     * Loads distributions data from the API with current filters
     */
    const loadData = async () => {
      setLoading(true);
      try {
        const response = await api.getDistributions(filters);
        setDistributions(response.data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load'));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [filters]);

  /**
   * Manually refreshes the distributions data
   */
  const refresh = async () => {
    const response = await api.getDistributions(filters);
    setDistributions(response.data);
  };

  return { distributions, loading, error, filters, setFilters, refresh };
};
