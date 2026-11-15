import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';

// With no token (staff demo sign-in) guest items are kept in localStorage, in
// the same shape the API returns, so the Lend out / Return flow can be used
// and shown without a backend. They're also listed in every Inventory view
// (see guestItemsAsInventory), so both screens move the same counts.
// There's no "to clean" step any more: Return puts the item straight back in
// Available (washing is part of returning it).
const DEMO_GUEST_ITEMS = () => [
  { item_id: 'demo-guest-1', name: 'Bath Towel', category: 'Linen', total: 10, in_use: 3, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-6', name: 'Hand Towel', category: 'Linen', total: 12, in_use: 2, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-2', name: 'Fleece Blanket', category: 'Bedding', total: 8, in_use: 2, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-7', name: 'Pet Bed (Small)', category: 'Bedding', total: 6, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-3', name: 'Pet Bed (Medium)', category: 'Bedding', total: 6, in_use: 2, to_clean: 0, damaged: 1 },
  { item_id: 'demo-guest-8', name: 'Pet Bed (Large)', category: 'Bedding', total: 4, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-9', name: 'Crate Mat', category: 'Bedding', total: 10, in_use: 3, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-10', name: 'Cooling Mat', category: 'Bedding', total: 4, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-4', name: 'Food & Water Bowl Set', category: 'Feeding', total: 12, in_use: 4, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-11', name: 'Slow Feeder Bowl', category: 'Feeding', total: 6, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-12', name: 'Water Dispenser', category: 'Feeding', total: 5, in_use: 2, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-5', name: 'Leash', category: 'Walking', total: 5, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-13', name: 'Harness', category: 'Walking', total: 5, in_use: 1, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-14', name: 'Cone / E-Collar', category: 'Care', total: 4, in_use: 0, to_clean: 0, damaged: 0 },
  { item_id: 'demo-guest-15', name: 'Play Toy Set', category: 'Play', total: 8, in_use: 3, to_clean: 0, damaged: 1 },
];
export const localGuestItems = createLocalStore('pawsitive_local_guest_items', DEMO_GUEST_ITEMS);

// Browsers that saved the older 5-item list: add the new items, and put
// any units left in the removed "to clean" state back into Available.
export const migrateGuestItems = () => {
  const saved = localGuestItems.get();
  const missing = DEMO_GUEST_ITEMS().filter((d) => !saved.some((g) => g.item_id === d.item_id));
  if (!missing.length && !saved.some((g) => g.to_clean)) return;
  const order = DEMO_GUEST_ITEMS().map((d) => d.item_id);
  const rank = (g) => (order.includes(g.item_id) ? order.indexOf(g.item_id) : order.length);
  localGuestItems.set([...saved.map((g) => ({ ...g, to_clean: 0 })), ...missing].sort((a, b) => rank(a) - rank(b)));
};
const withAvailable = (g) => ({ ...g, available: g.total - g.in_use - g.to_clean - g.damaged });

// Guest items as rows of the shared inventory list (Frontdesk / Manager /
// Business Owner). Stock = units available to lend right now.
export const GUEST_INVENTORY_PREFIX = 'guest:';
export const isGuestInventoryId = (id) => String(id).startsWith(GUEST_INVENTORY_PREFIX);
export const guestItemsAsInventory = (items) => items.map((g) => ({
  id: `${GUEST_INVENTORY_PREFIX}${g.item_id}`,
  name: g.name,
  category: 'Guest Items',
  subcategory: g.category,
  stock: Math.max(0, g.total - g.in_use - (g.to_clean || 0) - g.damaged),
  unit: 'pieces',
  lowStockThreshold: g.low_stock_threshold ?? 2,
  barcode: '',
  expiryDate: null,
  purchaseRequest: g.purchaseRequest || null,
  deliverySlip: g.deliverySlip || null,
  guestItem: { total: g.total, inUse: g.in_use, damaged: g.damaged },
}));

// Edits made from an Inventory view on a guest-item row. Stock changes
// (restock, delivery received, manual count) change how many units exist in
// total; units already lent out or damaged stay as they are.
export const updateGuestInventoryItem = (id, updates) => {
  const itemId = String(id).slice(GUEST_INVENTORY_PREFIX.length);
  localGuestItems.update((all) => all.map((g) => {
    if (g.item_id !== itemId) return g;
    const next = { ...g };
    if (updates.name) next.name = updates.name;
    if ('purchaseRequest' in updates) next.purchaseRequest = updates.purchaseRequest;
    if ('deliverySlip' in updates) next.deliverySlip = updates.deliverySlip;
    if (updates.lowStockThreshold !== undefined) next.low_stock_threshold = Number(updates.lowStockThreshold);
    if (updates.stock !== undefined) next.total = Math.max(0, Number(updates.stock)) + g.in_use + (g.to_clean || 0) + g.damaged;
    return next;
  }));
};
export const adjustGuestInventoryStock = (id, delta) => {
  const itemId = String(id).slice(GUEST_INVENTORY_PREFIX.length);
  localGuestItems.update((all) => all.map((g) => {
    if (g.item_id !== itemId) return g;
    const free = g.total - g.in_use - (g.to_clean || 0) - g.damaged;
    return { ...g, total: g.total + Math.max(-free, delta) };
  }));
};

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
  if (!token) {
    migrateGuestItems();
    return { success: true, data: localGuestItems.get().map(withAvailable) };
  }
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
