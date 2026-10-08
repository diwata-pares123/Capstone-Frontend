import { apiClient } from './apiClient';

/**
 * Inventory service
 * All endpoints require a valid staff token in the Authorization header.
 */

export async function getCatalog({ token }) {
  return apiClient('inventory', {
    method: 'GET',
    token,
  });
}

export async function registerProduct({
  token,
  barcode,
  item_name,
  category,
  stock_quantity,
  reorder_level,
  unit_price,
  confirm_password,
}) {
  return apiClient('inventory', {
    method: 'POST',
    token,
    body: {
      barcode,
      item_name,
      category,
      stock_quantity,
      reorder_level,
      unit_price,
      confirm_password,
    },
  });
}

export async function restockItem({ token, item_id, quantity_added, confirm_password }) {
  return apiClient('inventory/restock', {
    method: 'POST',
    token,
    body: { item_id, quantity_added, confirm_password },
  });
}

export async function getLowStockAlerts({ token }) {
  return apiClient('inventory/low-stock', {
    method: 'GET',
    token,
  });
}

export async function getDeductionReport({ token, month, year }) {
  return apiClient('inventory/report', {
    method: 'GET',
    token,
    query: { month, year },
  });
}
