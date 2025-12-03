import { useState, useEffect } from 'react';
import type { Distribution } from '../types';
import { api } from '../api';

export const useDistributionDetail = (id: string) => {
  const [distribution, setDistribution] = useState<Distribution | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;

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

  const refresh = async () => {
    const response = await api.getDistributionById(id);
    setDistribution(response.data);
  };

  return { distribution, loading, error, refresh };
};
