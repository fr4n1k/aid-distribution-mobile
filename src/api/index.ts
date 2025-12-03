import { mockDistributions } from './mockData';

export const api = {
  async getDistributions(filters?: { region?: string; status?: string }) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let data = [...mockDistributions];
    if (filters?.region && filters.region !== 'all') {
      data = data.filter((d) => d.region === filters.region);
    }
    if (filters?.status && filters.status !== 'all') {
      data = data.filter((d) => d.status === filters.status);
    }
    data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return { data, total: data.length };
  },

  async getDistributionById(id: string) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const distribution = mockDistributions.find((d) => d.id === id);
    if (!distribution) throw new Error('Distribution not found');
    return { data: distribution };
  },
};
