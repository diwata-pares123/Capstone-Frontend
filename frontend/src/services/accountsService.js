import { apiClient } from './apiClient';

/**
 * Staff account management. Business Owner or Manager only — Manager cannot
 * create or see Business Owner (role_id 1) accounts, enforced server-side.
 */

export async function createAccount({ token, email, password, name, role_id, contact_number, address, specialization }) {
  return apiClient('auth/accounts', {
    method: 'POST',
    token,
    body: { email, password, name, role_id, contact_number, address, specialization },
  });
}

export async function listAccounts({ token, search }) {
  return apiClient('auth/accounts', {
    method: 'GET',
    token,
    query: search ? { search } : undefined,
  });
}

export async function deactivateAccount({ token, user_id }) {
  return apiClient(`auth/accounts/${user_id}/deactivate`, {
    method: 'PATCH',
    token,
  });
}

export async function reactivateAccount({ token, user_id }) {
  return apiClient(`auth/accounts/${user_id}/reactivate`, {
    method: 'PATCH',
    token,
  });
}
