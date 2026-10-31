import { apiClient } from './apiClient';

/**
 * Promotions service.
 * List is public (no auth, used by the landing page). Create/update/delete
 * require Business Owner or Manager.
 */

export async function listPromotions() {
  return apiClient('promotions', {
    method: 'GET',
  });
}

// Staff-only: every promotion, including archived (is_active: false) ones.
export async function listAllPromotions({ token }) {
  return apiClient('promotions/all', {
    method: 'GET',
    token,
  });
}

// Hides a promotion from the public list (sets is_active: false) without
// deleting it -- real backend archive/restore, not the old local-only layer.
export async function archivePromotion({ token, promotion_id }) {
  return apiClient(`promotions/${promotion_id}/archive`, {
    method: 'PATCH',
    token,
  });
}

export async function restorePromotion({ token, promotion_id }) {
  return apiClient(`promotions/${promotion_id}/restore`, {
    method: 'PATCH',
    token,
  });
}

export async function createPromotion({ token, image, alt, heading, text, btnText, services, requiresAuth }) {
  return apiClient('promotions', {
    method: 'POST',
    token,
    body: { image, alt, heading, text, btnText, services, requiresAuth },
  });
}

export async function updatePromotion({ token, promotion_id, image, alt, heading, text, btnText, services, requiresAuth }) {
  return apiClient(`promotions/${promotion_id}`, {
    method: 'PATCH',
    token,
    body: { image, alt, heading, text, btnText, services, requiresAuth },
  });
}

export async function deletePromotion({ token, promotion_id }) {
  return apiClient(`promotions/${promotion_id}`, {
    method: 'DELETE',
    token,
  });
}

// Business Owner-only. A Manager's create/edit always comes back pending;
// this is how it gets approved/rejected (or re-reviewed after a Manager's
// edit reopens an already-approved promo back to pending).
export async function reviewPromotion({ token, promotion_id, decision, reason }) {
  return apiClient(`promotions/${promotion_id}/review`, {
    method: 'PATCH',
    token,
    body: { decision, reason, confirmed: true },
  });
}
