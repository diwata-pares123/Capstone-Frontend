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
    },
  });
}

export async function restockItem({ token, item_id, quantity_added }) {
  return apiClient('inventory/restock', {
    method: 'POST',
    token,
    body: { item_id, quantity_added },
  });
}

export async function getLowStockAlerts({ token }) {
  return apiClient('inventory/low-stock', {
    method: 'GET',
    token,
  });
}

export async function getDeductionReport({ token, startDate, endDate }) {
  return apiClient('inventory/report', {
    method: 'POST',
    token,
    body: { startDate, endDate },
  });
}
