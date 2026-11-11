import { apiClient } from './apiClient';
import { listLocalAccounts, createLocalAccount, setLocalAccountActive } from '../utils/accounts.js';

/**
 * Staff account management. Business Owner or Manager only — Manager cannot
 * create or see Business Owner (role_id 1) accounts, enforced server-side.
 * With no token (offline/demo sign-in) these use the local account list.
 */

export async function createAccount({ token, email, password, name, role_id, contact_number, address, specialization }) {
  if (!token) return { success: true, data: createLocalAccount({ email, password, name, role_id, specialization }) };
  return apiClient('auth/accounts', {
    method: 'POST',
    token,
    body: { email, password, name, role_id, contact_number, address, specialization },
  });
}

export async function listAccounts({ token, search }) {
  if (!token) return { success: true, data: listLocalAccounts() };
  return apiClient('auth/accounts', {
    method: 'GET',
    token,
    query: search ? { search } : undefined,
  });
}

export async function deactivateAccount({ token, user_id }) {
  if (!token) return { success: true, data: setLocalAccountActive(user_id, false) };
  return apiClient(`auth/accounts/${user_id}/deactivate`, {
    method: 'PATCH',
    token,
  });
}

export async function reactivateAccount({ token, user_id }) {
  if (!token) return { success: true, data: setLocalAccountActive(user_id, true) };
  return apiClient(`auth/accounts/${user_id}/reactivate`, {
    method: 'PATCH',
    token,
  });
}
