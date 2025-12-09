import { useState, useEffect } from 'react';
import type { Distribution } from '../types';
import { api } from '../api';

/**
 * Custom hook for managing a single distribution's detail data.
 * Fetches distribution details from the API by ID,
 * and provides loading, error states, and refresh functionality.
 *
 * @param id - The ID of the distribution to fetch
 * @returns Object containing distribution data, loading state, error state, and refresh function
 *
 * @example
 * ```tsx
 * const { distribution, loading, error, refresh } = useDistributionDetail('123');
 *
 * if (loading) return <Spinner />;
 * if (error) return <ErrorMessage error={error} />;
 * if (!distribution) return <NotFound />;
 *
 * return <DistributionDetailView distribution={distribution} />;
 * ```
 */
export const useDistributionDetail = (id: string) => {
  const [distribution, setDistribution] = useState<Distribution | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;

    /**
     * Loads distribution detail data from the API
     */
    const loadData = async () => {
      setLoading(true);
      try {
        const response = await api.getDistributionById(id);
        setDistribution(response.data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load'));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  /**
   * Manually refreshes the distribution detail data
   */
  const refresh = async () => {
    const response = await api.getDistributionById(id);
    setDistribution(response.data);
  };

  return { distribution, loading, error, refresh };
};
