import { apiClient } from './apiClient';

/**
 * Feedback service
 * Role: Pet Owner (4)
 */

export async function submitReview({
  token,
  service_request_id,
  rating,
  comments,
}) {
  return apiClient('feedback', {
    method: 'POST',
    token,
    body: { service_request_id, rating, comments },
  });
}

export async function getFeedback({ token, limit }) {
  return apiClient('feedback', {
    method: 'GET',
    token,
    query: limit ? { limit } : undefined,
  });
}
