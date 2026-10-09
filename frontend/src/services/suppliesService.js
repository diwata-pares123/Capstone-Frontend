import { apiClient } from './apiClient';

// Attendant/Groomer "Supplies" — distilled water log + lendable guest
// items. Separate from the main /inventory catalog (different data model
// entirely — state-transition unit counts, not a single stock number).

export async function getWaterSupply({ token }) {
  return apiClient('supplies/water', { method: 'GET', token });
}

export async function logWaterChange({ token, change, note }) {
  return apiClient('supplies/water', { method: 'PATCH', token, body: { change, note } });
}

export async function listGuestItems({ token }) {
  return apiClient('supplies/guest-items', { method: 'GET', token });
}

// Business Owner/Manager only — defining a new item type.
export async function createGuestItem({ token, name, category, available }) {
  return apiClient('supplies/guest-items', { method: 'POST', token, body: { name, category, available } });
}

export async function moveGuestItemUnit({ token, item_id, from, to, quantity }) {
  return apiClient(`supplies/guest-items/${item_id}/move`, {
    method: 'POST',
    token,
    body: { from, to, quantity },
  });
}
