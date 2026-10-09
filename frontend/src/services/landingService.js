import { apiClient } from './apiClient';

// Public, no-auth — the landing page's trust-bar stats + testimonials.
export async function getLandingHighlights() {
  return apiClient('public/landing-highlights', { method: 'GET' });
}
