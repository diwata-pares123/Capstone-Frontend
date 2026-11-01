import { apiClient } from './apiClient';

/**
 * Tracking service
 * Roles: Staff Kennel Scan & Activity Log (1,2,3), Customer Feed (4)
 */

export async function scanKennel({ token, kennel_id }) {
  return apiClient('tracking/scan-kennel', {
    method: 'POST',
    token,
    body: { kennel_id },
  });
}

export async function logActivity({
  token,
  service_request_id,
  pet_id,
  kennel_id,
  activity_type,
  notes,
}) {
  return apiClient('tracking/activity', {
    method: 'POST',
    token,
    body: { service_request_id, pet_id, kennel_id, activity_type, notes },
  });
}

export async function getCustomerPetFeed({ token, pet_id }) {
  return apiClient(`tracking/feed/${pet_id}`, {
    method: 'GET',
    token,
  });
}

// Live Updates: a real photo taken right now with the device camera, sent
// to the owner's Live Pet Tracking page. media is the same base64 data URL
// LiveCameraCapture.jsx produces. Attendant/Groomer only.
export async function sendLiveUpdate({ token, booking_id, pet_id, title, caption, media, mime }) {
  return apiClient('tracking/live-updates', {
    method: 'POST',
    token,
    body: { booking_id, pet_id, title, caption, media, mime },
  });
}

// media_url on each record is a signed URL valid 10 minutes -- re-fetch on
// every list call, never cache it across a longer session.
export async function listLiveUpdates({ token, pet_id }) {
  return apiClient(`tracking/live-updates/${pet_id}`, {
    method: 'GET',
    token,
  });
}

export async function checkOutKennel({ token, kennel_id }) {
  return apiClient('tracking/check-out', {
    method: 'POST',
    token,
    body: { kennel_id },
  });
}

export async function getKennelList({ token, status }) {
  return apiClient('tracking/kennels', {
    method: 'GET',
    token,
    query: status ? { status } : undefined,
  });
}
