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
