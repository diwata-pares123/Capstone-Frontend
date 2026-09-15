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
