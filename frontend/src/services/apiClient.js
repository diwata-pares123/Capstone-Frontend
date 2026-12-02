/**
 * Base API client for the Capstone frontend.
 * All requests go through the API Gateway at /api.
 * The backend never exposes microservice ports directly.
 */

const BASE_URL = import.meta.env.MODE === 'production'
  ? '/api'
  : import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const AUTH_REFRESH_REQUIRED_EVENT = 'pawsitive:auth-refresh-required';
// Fired after apiClient's own silent refresh+retry succeeds, so App.jsx can
// sync its React token/refreshToken state from storage -- otherwise every
// OTHER part of the app keeps using the now-stale token in memory until its
// own proactive refresh cycle happens to catch up.
export const API_CLIENT_TOKEN_REFRESHED_EVENT = 'pawsitive:api-client-token-refreshed';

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

// Whichever storage currently holds this exact access_token also holds its
// matching refresh_token -- apiClient is a plain module function, not a
// hook, so it has no direct access to App.jsx's authStorage state and has to
// find it this way instead.
function findAuthStorage(token) {
  if (typeof window === 'undefined') return null;
  if (localStorage.getItem('access_token') === token) return localStorage;
  if (sessionStorage.getItem('access_token') === token) return sessionStorage;
  return null;
}

// GAP FIX: a stale-but-otherwise-valid-password request (e.g. Confirm Your
// Password on an inventory restock after the token quietly expired mid-idle)
// used to be a guaranteed failure even once /auth/refresh existed -- this
// fired AUTH_REFRESH_REQUIRED_EVENT and then threw the ORIGINAL error
// anyway, without ever retrying the call the user actually just made. One
// shared in-flight promise per stale token so concurrent 401s from several
// calls around the same moment all await the same real refresh instead of
// each firing their own (which would race against Supabase's refresh-token
// rotation -- the second concurrent call would get rejected using a
// refresh_token the first one already consumed).
const refreshInFlightByToken = new Map();
async function silentRefresh(token) {
  const storage = findAuthStorage(token);
  const refresh_token = storage?.getItem('refresh_token');
  if (!storage || !refresh_token) return null;

  if (refreshInFlightByToken.has(token)) return refreshInFlightByToken.get(token);

  const attempt = (async () => {
    try {
      const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success || !data?.data?.access_token) return null;
      storage.setItem('access_token', data.data.access_token);
      if (data.data.refresh_token) storage.setItem('refresh_token', data.data.refresh_token);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(API_CLIENT_TOKEN_REFRESHED_EVENT, {
          detail: { oldToken: token, newToken: data.data.access_token, refreshToken: data.data.refresh_token || null },
        }));
      }
      return data.data.access_token;
    } catch {
      return null;
    }
  })();

  refreshInFlightByToken.set(token, attempt);
  try {
    return await attempt;
  } finally {
    refreshInFlightByToken.delete(token);
  }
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
export async function apiClient(endpoint, { token, body, method = 'GET', query = {}, _retried = false } = {}) {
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
    const message = data.message || data.error || 'Something went wrong';
    if (response.status === 401 && token && typeof window !== 'undefined') {
      if (SESSION_EXPIRED_PATTERN.test(message)) {
        // GAP FIX: retry the exact call the user just made once, silently,
        // instead of only refreshing in the background for NEXT time. Skips
        // AUTH_REFRESH_REQUIRED_EVENT here deliberately -- that would start
        // a second, independent refresh in App.jsx racing this one against
        // the same refresh_token.
        if (!_retried) {
          const newToken = await silentRefresh(token);
          if (newToken) {
            return apiClient(endpoint, { token: newToken, body, method, query, _retried: true });
          }
        }
        // Refresh genuinely failed (or we already retried once) -- same
        // forced-logout fallback as before, unchanged.
        window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT, { detail: { token } }));
      } else {
        // Any other 401 with a token (not a stale-token message -- e.g. a
        // wrong password): unchanged, let App try its own background renewal.
        window.dispatchEvent(new CustomEvent(AUTH_REFRESH_REQUIRED_EVENT, { detail: { token } }));
      }
    }
    throw {
      status: response.status,
      message,
      data,
    };
  }

  return data;
}

export const SESSION_EXPIRED_EVENT = 'pawsitive:session-expired';
// GAP FIX: didn't match the backend's own literal rejection string for a
// request that reached it with a missing/empty Authorization header
// (rbac.guard.ts's "No token provided") -- confirmed by reading that
// guard's exact message, not assumed. A momentarily empty/stale token at
// request time then fell through as a raw, unclassified error instead of
// the silent-retry/"session needs to refresh" treatment every other
// stale-token message already gets, and wrongly counted toward
// PinModal's 3-strike lockout on ManagerInventoryPage. This only ever
// fires for a call that was actually sent with a token (apiClient's own
// retry branch requires `token` truthy; ManagerInventoryPage's own
// `if (!token)` guard already short-circuits the no-token-at-all case
// before any network call or this regex is ever reached) -- broadening
// it here cannot mask that separate, local-only code path.
export const SESSION_EXPIRED_PATTERN = /invalid or expired token|jwt expired|token expired|no token provided/i;

// True when a JWT's `exp` time has passed (with a small safety margin).
// Unreadable tokens count as not expired -- the backend still decides.
export function isTokenExpired(token, marginSeconds = 30) {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' && payload.exp - marginSeconds <= Date.now() / 1000;
  } catch {
    return false;
  }
}

export default apiClient;
