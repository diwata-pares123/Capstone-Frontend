import { apiClient } from './apiClient';

/**
 * Shop service — aligned with shop.controller.ts.
 */

// Public storefront browse — no auth required, cached 60s backend-side.
export async function listShopProducts({ category, search, min_price, max_price, page, page_size } = {}) {
  const query = {};
  if (category) query.category = category;
  if (search) query.search = search;
  if (min_price != null) query.min_price = min_price;
  if (max_price != null) query.max_price = max_price;
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('shop/products', {
    method: 'GET',
    query: Object.keys(query).length ? query : undefined,
  });
}

export async function getCart({ token }) {
  return apiClient('shop/cart', {
    method: 'GET',
    token,
  });
}

export async function addToCart({ token, item_id, quantity }) {
  return apiClient('shop/cart', {
    method: 'POST',
    token,
    body: { item_id, quantity },
  });
}

export async function updateCartItem({ token, cart_item_id, quantity }) {
  return apiClient(`shop/cart/${cart_item_id}`, {
    method: 'PATCH',
    token,
    body: { quantity },
  });
}

export async function removeCartItem({ token, cart_item_id }) {
  return apiClient(`shop/cart/${cart_item_id}`, {
    method: 'DELETE',
    token,
  });
}

export async function getWishlist({ token }) {
  return apiClient('shop/wishlist', {
    method: 'GET',
    token,
  });
}

export async function addToWishlist({ token, item_id }) {
  return apiClient('shop/wishlist', {
    method: 'POST',
    token,
    body: { item_id },
  });
}

export async function removeFromWishlist({ token, item_id }) {
  return apiClient(`shop/wishlist/${item_id}`, {
    method: 'DELETE',
    token,
  });
}

export async function getMyOrders({ token, page, page_size } = {}) {
  const query = {};
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('shop/orders', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// GAP FIX, 2026-12-01: staff-only (Business Owner/Front Desk/Manager) --
// every customer's orders, not just the logged-in owner's own. Backend had
// zero real caller for this before (nor a way for staff to even see the
// order list at all).
export async function listAllOrders({ token, page, page_size } = {}) {
  const query = {};
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('shop/orders/all', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// Staff-only. delivery_notes is optional and independent of status -- a
// status-only call never blanks out a previously-recorded note.
export async function updateOrderStatus({ token, order_id, status, delivery_notes }) {
  return apiClient(`shop/orders/${order_id}/status`, {
    method: 'PATCH',
    token,
    body: { status, delivery_notes },
  });
}

// confirmed: true — checkout is one of the 4 endpoints requiring explicit
// confirmation. The FE's own ConfirmModal already gathers that consent
// before this is called, so there's no separate unconfirmed probe call.
// cart_item_ids is optional — omit it to check out the whole cart (old
// behavior), or pass specific real cart_item_ids to check out only those
// lines, leaving the rest in the cart (backend GAP FIX, confirmed live).
export async function checkout({ token, delivery_method, cart_item_ids }) {
  return apiClient('shop/checkout', {
    method: 'POST',
    token,
    body: {
      delivery_method,
      confirmed: true,
      ...(cart_item_ids && cart_item_ids.length > 0 ? { cart_item_ids } : {}),
    },
  });
}
