import { apiClient } from './apiClient';
import { GROOMER_SUPPLY_CATEGORIES } from '../data/inventoryData.js';

// Everything in the sheet's Scissors and Blade sections is a tool for the
// Groomer (Ear Cleaning and Stop Bleeding included), so the Consumables tab
// only has Hydra, Hyponic and Soap & Cleaner items
const TOOL_SECTIONS = ['Scissors', 'Blade'];

// The grooming items from the store's inventory sheets (Grooming and
// Soap & Cleaner), in the same shape as the API's grooming supplies. Used
// when there's no backend list (demo sign-in, or the server returned
// nothing), so the Groomer's Inventory tab always matches the Inventory
// page: tools (scissors, blades) are equipment tracked by condition,
// everything else is a consumable that gets used up.
export const groomingSuppliesFromInventory = (inventory = []) => inventory
  .filter((item) => GROOMER_SUPPLY_CATEGORIES.includes(item.category) && item.is_active !== false)
  .map((item) => {
    const pr = item.purchaseRequest;
    const open = pr && !['Fulfilled', 'Received', 'Cancelled'].includes(pr.status);
    return {
      id: item.id,
      kind: TOOL_SECTIONS.includes(item.subcategory) ? 'equipment' : 'consumable',
      name: item.name,
      subcategory: item.subcategory || item.category,
      unit: item.unit,
      stock: item.stock,
      lowStockThreshold: item.lowStockThreshold,
      condition: item.condition || 'Good',
      restockRequestedAt: open ? pr.dateRequested : null,
      restockRequestedBy: open ? pr.requestedBy : null,
      fromInventory: true,
    };
  });

// snake_case real record -> the camelCase shape this FE's components
// already expect (same field names groomingStore.js's local demo data used).
export const toClientGroomingSupply = (s) => ({
  id: s.supply_id,
  kind: s.kind,
  name: s.name,
  unit: s.unit,
  stock: s.stock,
  lowStockThreshold: s.low_stock_threshold,
  condition: s.condition,
  restockRequestedAt: s.restock_requested_at,
  restockRequestedBy: s.restock_requested_by,
})

// Attendant/Groomer read+write (use/request-restock/condition); Front
// Desk/Manager/BO read-only oversight. Confirmed live: everyone can GET,
// only Manager/BO can POST a new supply (403 for others).
export async function listGroomingSupplies({ token }) {
  return apiClient('inventory/grooming-supplies', { method: 'GET', token });
}

export async function createGroomingSupply({ token, kind, name, unit, stock, low_stock_threshold, condition }) {
  return apiClient('inventory/grooming-supplies', {
    method: 'POST',
    token,
    body: { kind, name, unit, stock, low_stock_threshold, condition },
  });
}

export async function useGroomingSupply({ token, supply_id }) {
  return apiClient(`inventory/grooming-supplies/${supply_id}/use`, { method: 'PATCH', token });
}

export async function requestGroomingRestock({ token, supply_id }) {
  return apiClient(`inventory/grooming-supplies/${supply_id}/request-restock`, { method: 'PATCH', token });
}

export async function setGroomingSupplyCondition({ token, supply_id, condition }) {
  return apiClient(`inventory/grooming-supplies/${supply_id}/condition`, {
    method: 'PATCH',
    token,
    body: { condition },
  });
}
