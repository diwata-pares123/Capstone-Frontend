/**
 * Base API client for the Capstone frontend.
 * All requests go through the API Gateway at /api.
 * The backend never exposes microservice ports directly.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const AUTH_REFRESH_REQUIRED_EVENT = 'pawsitive:auth-refresh-required';

/**
 * Build the Authorization header from an access token.
 */
export function getAuthHeaders(token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Generic fetch wrapper.
 * @param {string} endpoint   - e.g. 'inventory'
 * @param {object} options    - fetch options
 * @param {string} options.token - Supabase access token
 * @param {object} options.body  - JSON body
 * @param {string} options.method
 * @param {object} options.query - query params
 */
export async function apiClient(endpoint, { token, body, method = 'GET', query = {} } = {}) {
  let url = `${BASE_URL}/${endpoint.replace(/^\//, '')}`;

  const queryString = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryString.append(key, value);
    }
  });

  if (queryString.toString()) {
    url += `?${queryString.toString()}`;
  }

  const fetchOptions = {
    method,
    headers: getAuthHeaders(token),
  };

  if (body !== undefined) {
    fetchOptions.body = JSON.stringify(body);
  }

  const response = await fetch(url, fetchOptions);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(AUTH_REFRESH_REQUIRED_EVENT, { detail: { token } }));
    }
    throw {
      status: response.status,
      message: data.message || data.error || 'Something went wrong',
      data,
    };
  }

  return data;
}

export default apiClient;
