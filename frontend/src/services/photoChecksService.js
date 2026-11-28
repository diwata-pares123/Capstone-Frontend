import { apiClient } from './apiClient';

// AI verification of attendant Live Update photos (D4 of the shared
// cross-repo plan) -- a background worker on the AI side posts a verdict
// for each photo; the backend owns the status bands and this is purely a
// post-hoc review surface for Front Desk (role 2) and Business Owner
// (role 1). The photo itself is never withheld, delayed, or altered for
// the pet owner -- these endpoints are read/review only, nothing here is
// in the upload path.

export async function getPhotoCheckSettings({ token }) {
  return apiClient('tracking/live-updates/ai-check/settings', { method: 'GET', token });
}

// Business-Owner-only on the backend (@Roles(1)) -- Front Desk never calls
// this; PhotoChecksPage only renders the control for role 1.
export async function updatePhotoCheckSettings({ token, mode }) {
  return apiClient('tracking/live-updates/ai-check/settings', {
    method: 'POST',
    token,
    body: { mode },
  });
}

export async function getPhotoChecksQueue({ token, status, from, to, page }) {
  return apiClient('tracking/live-updates/ai-check/queue', {
    method: 'GET',
    token,
    query: { status, from, to, page },
  });
}

export async function reviewPhotoCheck({ token, update_id, review_outcome }) {
  return apiClient(`tracking/live-updates/ai-check/${update_id}/review`, {
    method: 'PATCH',
    token,
    body: { review_outcome },
  });
}

export async function getPhotoChecksReport({ token, from, to }) {
  return apiClient('tracking/live-updates/ai-check/report', {
    method: 'GET',
    token,
    query: { from, to },
  });
}
