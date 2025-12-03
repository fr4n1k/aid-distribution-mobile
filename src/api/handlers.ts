import { http, HttpResponse } from 'msw';
import { mockDistributions } from './mockData';

const API_BASE = 'https://api.aidonic.mock/api';

export const handlers = [
  http.get(`${API_BASE}/distributions`, ({ request }) => {
    const url = new URL(request.url);
    const region = url.searchParams.get('region');
    const status = url.searchParams.get('status');
    let data = [...mockDistributions];
    if (region && region !== 'all') {
      data = data.filter((d) => d.region === region);
    }
    if (status && status !== 'all') {
      data = data.filter((d) => d.status === status);
    }
    data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return HttpResponse.json({ data, total: data.length });
  }),

  http.get(`${API_BASE}/distributions/:id`, ({ params }) => {
    const distribution = mockDistributions.find((d) => d.id === params.id);
    if (!distribution) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ data: distribution });
  }),
];
