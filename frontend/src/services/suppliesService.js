import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';

// With no token (staff demo sign-in) guest items are kept in localStorage, in
// the same shape the API returns, so the Lend out / Return / Mark cleaned
// flow can be used and shown without a backend.
const DEMO_GUEST_ITEMS = () => [
  { item_id: 'demo-guest-1', name: 'Bath Towel', category: 'Linen', total: 10, in_use: 3, to_clean: 2, damaged: 0 },
  { item_id: 'demo-guest-2', name: 'Fleece Blanket', category: 'Bedding', total: 8, in_use: 2, to_clean: 1, damaged: 0 },
  { item_id: 'demo-guest-3', name: 'Pet Bed (Medium)', category: 'Bedding', total: 6, in_use: 2, to_clean: 0, damaged: 1 },
  { item_id: 'demo-guest-4', name: 'Food & Water Bowl Set', category: 'Feeding', total: 12, in_use: 4, to_clean: 3, damaged: 0 },
  { item_id: 'demo-guest-5', name: 'Leash', category: 'Walking', total: 5, in_use: 1, to_clean: 0, damaged: 0 },
];
const localGuestItems = createLocalStore('pawsitive_local_guest_items', DEMO_GUEST_ITEMS);
const withAvailable = (g) => ({ ...g, available: g.total - g.in_use - g.to_clean - g.damaged });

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
  if (!token) return { success: true, data: localGuestItems.get().map(withAvailable) };
  return apiClient('supplies/guest-items', { method: 'GET', token });
}

// Business Owner/Manager only — defining a new item type.
export async function createGuestItem({ token, name, category, available }) {
  return apiClient('supplies/guest-items', { method: 'POST', token, body: { name, category, available } });
}

export async function moveGuestItemUnit({ token, item_id, from, to, quantity }) {
  if (!token) {
    const qty = quantity || 1;
    const item = localGuestItems.get().find((g) => g.item_id === item_id);
    const fromCount = item ? (from === 'available' ? withAvailable(item).available : item[from]) : 0;
    if (!item || fromCount < qty) throw { message: 'Not enough units to move.' };
    localGuestItems.update((all) => all.map((g) => {
      if (g.item_id !== item_id) return g;
      const next = { ...g };
      if (from !== 'available') next[from] -= qty;
      if (to !== 'available') next[to] += qty;
      return next;
    }));
    return { success: true };
  }
  return apiClient(`supplies/guest-items/${item_id}/move`, {
    method: 'POST',
    token,
    body: { from, to, quantity },
  });
}
