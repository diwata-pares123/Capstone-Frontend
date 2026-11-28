import { apiClient } from './apiClient';

/**
 * Authentication service
 * Role access: Public
 */

export async function login({ email, password }) {
  return apiClient('auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

// Exchanges a stored refresh_token for a fresh access_token/refresh_token pair.
export async function refreshAccessToken({ refresh_token }) {
  if (!refresh_token) return { success: false };
  return apiClient('auth/refresh', {
    method: 'POST',
    body: { refresh_token },
  });
}

// Always resolves { success: true } regardless of whether the email matches
// a real account -- the backend deliberately never reveals which emails are
// registered. If it does match, it emails a reset link; nothing here can
// (or should) distinguish the two cases.
export async function forgotPassword({ email }) {
  return apiClient('auth/forgot-password', {
    method: 'POST',
    body: { email },
  });
}

// Throws (via apiClient's normal 401 handling) with message "This reset
// link is invalid or has expired." for a wrong, already-used, or expired
// token -- callers should show that message directly, it's already
// user-facing as written.
export async function resetPassword({ token, new_password }) {
  return apiClient('auth/reset-password', {
    method: 'POST',
    body: { token, new_password },
  });
}

export async function changePassword({ token, current_password, new_password }) {
  return apiClient('auth/change-password', {
    method: 'POST',
    token,
    body: { current_password, new_password },
  });
}

// Google Sign-In Sync: exchanges a real Supabase session access_token
// (from supabase.auth.signInWithOAuth) for our own Gateway session.
export async function googleSync({ access_token }) {
  return apiClient('auth/google-sync', {
    method: 'POST',
    body: { access_token },
  });
}

// GAP FIX: Settings page's Marketing emails toggle used to flip local
// React state only -- these are the real backend calls behind it.
export async function getMarketingPreference({ token }) {
  return apiClient('auth/me/marketing-preference', {
    method: 'GET',
    token,
  });
}

export async function updateMarketingPreference({ token, marketing_opt_in }) {
  return apiClient('auth/me/marketing-preference', {
    method: 'PATCH',
    token,
    body: { marketing_opt_in },
  });
}

export async function signup({
  email,
  password,
  name,
  contact_number,
  address,
  role_id,
}) {
  return apiClient('auth/signup', {
    method: 'POST',
    body: {
      email,
      password,
      name,
      contact_number,
      address,
      role_id,
    },
  });
}
