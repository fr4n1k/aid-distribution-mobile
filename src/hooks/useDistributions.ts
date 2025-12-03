import { useState, useEffect } from 'react';
import type { Distribution } from '../types';
import { api } from '../api';

export const useDistributions = (initialFilters?: { region?: string; status?: string }) => {
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [filters, setFilters] = useState(initialFilters || {});

  useEffect(() => {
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

  const refresh = async () => {
    const response = await api.getDistributions(filters);
    setDistributions(response.data);
  };

  return { distributions, loading, error, filters, setFilters, refresh };
};
