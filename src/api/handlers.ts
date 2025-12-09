import { http, HttpResponse } from 'msw';
import { mockDistributions } from './mockData';

/**
 * Base URL for the mock API
 */
const API_BASE = 'https://api.aidonic.mock/api';

/**
 * MSW (Mock Service Worker) request handlers for the distributions API.
 * These handlers intercept HTTP requests and return mock data for testing and development.
 *
 * Endpoints:
 * - GET /distributions - List distributions with optional filtering
 * - GET /distributions/:id - Get single distribution by ID
 *
 * @see https://mswjs.io/docs/
 */
export const handlers = [
  /**
   * Handler for fetching a list of distributions.
   * Supports query parameters: region, status
   * Returns distributions sorted by date (newest first)
   */
  http.get(`${API_BASE}/distributions`, ({ request }) => {
    const url = new URL(request.url);
    const region = url.searchParams.get('region');
    const status = url.searchParams.get('status');

    let data = [...mockDistributions];

    // Apply region filter
    if (region && region !== 'all') {
      data = data.filter((d) => d.region === region);
    }

    // Apply status filter
    if (status && status !== 'all') {
      data = data.filter((d) => d.status === status);
    }

    // Sort by date (newest first)
    data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return HttpResponse.json({ data, total: data.length });
  }),

  /**
   * Handler for fetching a single distribution by ID.
   * Returns 404 if the distribution is not found.
   */
  http.get(`${API_BASE}/distributions/:id`, ({ params }) => {
    const distribution = mockDistributions.find((d) => d.id === params.id);

    if (!distribution) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({ data: distribution });
  }),
];
