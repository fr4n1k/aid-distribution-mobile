import { mockDistributions } from './mockData';
import type { Distribution } from '../types';

/**
 * Filters for querying distributions
 */
interface DistributionFilters {
  /** Filter by region name, or 'all' for no filter */
  region?: string;
  /** Filter by status, or 'all' for no filter */
  status?: string;
}

/**
 * Response structure for distribution list queries
 */
interface DistributionsResponse {
  /** Array of distributions matching the query */
  data: Distribution[];
  /** Total count of distributions */
  total: number;
}

/**
 * Response structure for single distribution queries
 */
interface DistributionResponse {
  /** The distribution data */
  data: Distribution;
}

/**
 * API client for humanitarian aid distributions.
 * Provides methods to fetch distribution data with filtering and sorting.
 * Currently uses mock data with simulated network delay.
 *
 * @example
 * ```ts
 * // Get all distributions
 * const { data, total } = await api.getDistributions();
 *
 * // Get filtered distributions
 * const { data } = await api.getDistributions({
 *   region: 'North America',
 *   status: 'Completed'
 * });
 *
 * // Get single distribution
 * const { data: distribution } = await api.getDistributionById('123');
 * ```
 */
export const api = {
  /**
   * Fetches a list of distributions with optional filtering.
   * Results are sorted by date in descending order (newest first).
   *
   * @param filters - Optional filters to apply (region and/or status)
   * @returns Promise resolving to distributions and total count
   */
  async getDistributions(filters?: DistributionFilters): Promise<DistributionsResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    let data = [...mockDistributions];

    // Apply region filter
    if (filters?.region && filters.region !== 'all') {
      data = data.filter((d) => d.region === filters.region);
    }

    // Apply status filter
    if (filters?.status && filters.status !== 'all') {
      data = data.filter((d) => d.status === filters.status);
    }

    // Sort by date (newest first)
    data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return { data, total: data.length };
  },

  /**
   * Fetches a single distribution by ID.
   *
   * @param id - The unique identifier of the distribution
   * @returns Promise resolving to the distribution data
   * @throws Error if distribution is not found
   */
  async getDistributionById(id: string): Promise<DistributionResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const distribution = mockDistributions.find((d) => d.id === id);
    if (!distribution) {
      throw new Error('Distribution not found');
    }

    return { data: distribution };
  },
};
