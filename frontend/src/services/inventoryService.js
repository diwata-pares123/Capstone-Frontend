import { apiClient } from './apiClient';

/**
 * Inventory service
 * All endpoints require a valid staff token in the Authorization header.
 */

// Real finding: the backend defaults to page_size 20 when none is passed
// (DEFAULT_PAGE_SIZE, same as every other paginated list endpoint) -- every
// caller here was getting only the first 20 of a real, much larger catalog
// (1695 items / 85 real pages) with no way to reach the rest. page_size
// defaults to a large-enough value to fetch the whole real catalog in one
// request (same pattern already used for qr-tracking's listAllPets), so
// callers that already filter/paginate this client-side keep working
// unchanged, just against the real full dataset instead of a frozen slice.
export async function getCatalog({ token, page, page_size = 2000 } = {}) {
  const query = { page_size };
  if (page) query.page = page;
  return apiClient('inventory', {
    method: 'GET',
    token,
    query,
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
