import { apiClient } from './apiClient';

/**
 * Payments service — manual proof-of-payment workflow (no payment gateway).
 * Pet Owner uploads a screenshot, Frontdesk/Manager/BO review and approve
 * or reject it. Covers both shop orders and service bookings.
 */

// Re-uploading the same reference_type+reference_id overwrites the previous
// screenshot and resets status to pending_review -- this is how a Pet Owner
// responds to a rejection. amount is required for a booking (no price list
// server-side to check against) and ignored for an order (server resolves
// the real total itself). reference_number (the GCash/bank transaction
// reference) is required for both reference types, any non-empty string up
// to 100 chars -- no format restriction since GCash and bank formats vary.
// No amount is sent -- the backend resolves the real amount itself for both
// orders (the real order total) and bookings (the fixed ₱100 reservation
// fee) and ignores a client-sent value.
export async function uploadPaymentProof({ token, reference_type, reference_id, reference_number, image_base64, mime_type }) {
  return apiClient('payments/proof', {
    method: 'POST',
    token,
    body: { reference_type, reference_id, reference_number, image_base64, mime_type },
  });
}

// The Pet Owner's own proofs across everything they've uploaded.
export async function getMyPaymentProofs({ token }) {
  return apiClient('payments/mine', {
    method: 'GET',
    token,
  });
}

// Frontdesk/Manager/BO: the pending-review queue.
// GAP FIX: the real backend reads this as `pageSize` (camelCase) --
// confirmed live in payments.controller.ts's @Query('pageSize') -- but this
// was sending `page_size` (snake_case), so the backend never saw it and
// silently fell back to its own default of 20 regardless of what was asked
// for. With a real backlog in the hundreds, that silently hid a freshly
// created proof from the front of this queue often enough to look like
// test flakiness.
export async function getPaymentsQueue({ token, page, page_size }) {
  const query = {};
  if (page) query.page = page;
  if (page_size) query.pageSize = page_size;
  return apiClient('payments/queue', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// Business Owner, Front Desk, and Manager (confirmed live against
// payments.controller.ts:134-135's @Roles(1, 2, 5) -- Front Desk IS
// allowed here; this comment previously said the opposite). Full history
// across every status. Same GAP FIX as getPaymentsQueue above -- the real
// backend reads this as `pageSize` (camelCase, confirmed in
// payments.controller.ts's getAll), not `page_size`.
export async function listPayments({ token, status, page, page_size }) {
  const query = {};
  if (status) query.status = status;
  if (page) query.page = page;
  if (page_size) query.pageSize = page_size;
  return apiClient('payments', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// Marks the underlying booking/order as paid. Re-reviewing an
// already-approved/rejected proof returns 409.
export async function approvePaymentProof({ token, proof_id }) {
  return apiClient(`payments/${proof_id}/approve`, {
    method: 'PATCH',
    token,
    body: { confirmed: true },
  });
}

export async function rejectPaymentProof({ token, proof_id, reason }) {
  return apiClient(`payments/${proof_id}/reject`, {
    method: 'PATCH',
    token,
    body: { confirmed: true, ...(reason ? { reason } : {}) },
  });
}
