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
