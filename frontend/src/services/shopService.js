import { apiClient } from './apiClient';

/**
 * Shop service
 * Scope (Module 3): only what checkout needs — building the real cart and
 * placing the real order. Cart removal, quantity updates, wishlist, order
 * history, and order cancel are intentionally not wired yet.
 */

export async function addToCart({ token, item_id, quantity }) {
  return apiClient('shop/cart', {
    method: 'POST',
    token,
    body: { item_id, quantity },
  });
}

// confirmed: true — checkout is one of the 4 endpoints requiring explicit
// confirmation. The FE's own ConfirmModal already gathers that consent
// before this is called, so there's no separate unconfirmed probe call.
export async function checkout({ token, delivery_method }) {
  return apiClient('shop/checkout', {
    method: 'POST',
    token,
    body: { delivery_method, confirmed: true },
  });
}
