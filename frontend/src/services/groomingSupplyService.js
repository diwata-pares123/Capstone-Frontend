import { apiClient } from './apiClient';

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
