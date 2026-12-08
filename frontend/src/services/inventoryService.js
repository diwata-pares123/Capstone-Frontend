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
//
// GAP FLAGGED, NOT APPLIED: a manager/BO revisions branch proposed flipping
// this to true (fully local inventory, no backend calls at all), reasoning
// the backend's catalog isn't the real curated store list yet. Checked live
// before accepting that: the real `inventory` table has 2,359 rows and does
// contain genuine retail items (e.g. "Anti Tick & Flea Collar", "Arctic
// Salmon Oil") mixed with accumulated test/seed rows from this project's own
// testing -- a data-hygiene problem, not a missing-backend problem, and
// there's no item-id bridge here the way shopData.js has for the 16 real
// Pawvide products, so flipping this would fully sever inventory from the
// backend rather than overlay onto it. Left false pending a decision.
export const USE_LOCAL_INVENTORY = false;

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

// GAP FIX: barcode edits on an existing item never actually saved to the
// server -- there was no FE wrapper for PATCH /inventory/:item_id at all.
// confirm_password is required server-side, same as registerProduct/
// restockItem above.
export async function updateProduct({ token, item_id, confirm_password, ...fields }) {
  return apiClient(`inventory/${item_id}`, {
    method: 'PATCH',
    token,
    body: { confirm_password, ...fields },
  });
}

// Backend gap found while fixing test-suite hygiene: there was no way to
// retire a discontinued product at all. Soft-delete via is_active=false --
// same shape as account/pet deactivation elsewhere in this app. Hides the
// item from the public GET /shop/products catalog immediately; staff's own
// GET /inventory view keeps showing it so it can be reactivated later.
export async function deactivateProduct({ token, item_id, confirm_password }) {
  return apiClient(`inventory/${item_id}/deactivate`, {
    method: 'PATCH',
    token,
    body: { confirm_password },
  });
}

export async function reactivateProduct({ token, item_id, confirm_password }) {
  return apiClient(`inventory/${item_id}/reactivate`, {
    method: 'PATCH',
    token,
    body: { confirm_password },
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

// Purchase Request / Delivery Slip -- single-record-per-item, no approval
// gate, status is server-managed. purchase_request/delivery_slip also come
// back inline on every GET /inventory row (null if neither exists yet), so
// these are only for creating/clearing, not for listing.
// `status` is accepted but ignored server-side -- the real backend manages
// it itself (Pending on create, auto-flips to Fulfilled on a matching
// delivery). Only meaningful if USE_LOCAL_INVENTORY is ever turned on.
// With no token (staff demo sign-in) the four slip calls below return the
// record in the API's shape without calling the backend; the caller keeps it
// on the locally saved inventory item. Real sessions always hit the backend.
export async function setPurchaseRequest({ token, item_id, quantity_requested, requested_by, date_requested, notes, status }) {
  if (!token) {
    return { success: true, data: { request_id: `PR-${Date.now()}`, quantity_requested, requested_by, date_requested, notes, status: status || 'Pending' } };
  }
  return apiClient(`inventory/${item_id}/purchase-request`, {
    method: 'POST',
    token,
    body: { quantity_requested, requested_by, date_requested, notes },
  });
}

export async function clearPurchaseRequest({ token, item_id }) {
  if (!token) return { success: true };
  return apiClient(`inventory/${item_id}/purchase-request`, {
    method: 'DELETE',
    token,
  });
}

// quantity_received is the TOTAL so far, not an increment -- the backend
// moves stock by the delta against whatever was previously saved.
export async function setDelivery({ token, item_id, quantity_received, supplier, received_by, date_delivered, status, notes }) {
  if (!token) {
    return { success: true, data: { delivery_id: `DR-${Date.now()}`, quantity_received, supplier, received_by, date_delivered, status, notes } };
  }
  return apiClient(`inventory/${item_id}/delivery`, {
    method: 'POST',
    token,
    body: { quantity_received, supplier, received_by, date_delivered, status, notes },
  });
}

export async function clearDelivery({ token, item_id }) {
  if (!token) return { success: true };
  return apiClient(`inventory/${item_id}/delivery`, {
    method: 'DELETE',
    token,
  });
}
