import { apiClient } from './apiClient';

/**
 * Feedback service.
 * Submit: Pet Owner (self only) or Front Desk/Business Owner
 * (on_behalf_of_owner_id, must match the real booking owner).
 */

export async function submitReview({
  token,
  service_request_id,
  rating,
  comments,
  on_behalf_of_owner_id,
}) {
  return apiClient('feedback', {
    method: 'POST',
    token,
    body: { service_request_id, rating, comments, on_behalf_of_owner_id },
  });
}

export async function getFeedback({ token, limit }) {
  return apiClient('feedback', {
    method: 'GET',
    token,
    query: limit ? { limit } : undefined,
  });
}
