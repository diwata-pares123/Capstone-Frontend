import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';

// Live updates saved on this device when the backend can't take them (no
// login token, or the server has no /tracking/live-updates route yet --
// "Cannot POST /api/tracking/live-updates"). Same shape as the API's records
// so every screen reads both the same way. Photos are shrunk before saving
// and only the latest ones are kept, so localStorage doesn't fill up.
export const localLiveUpdatesStore = createLocalStore('pawsitive:liveUpdates', []);
const MAX_LOCAL_UPDATES = 40;

const shrinkPhoto = (dataUrl, maxSide = 720) => new Promise((resolve) => {
  if (typeof document === 'undefined' || !String(dataUrl).startsWith('data:image')) { resolve(dataUrl); return; }
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    resolve(canvas.toDataURL('image/jpeg', 0.75));
  };
  img.onerror = () => resolve(dataUrl);
  img.src = dataUrl;
});

const sameName = (a, b) => Boolean(a) && Boolean(b) && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

// A local update belongs to a pet when the ids match, or (demo pets, which
// have no real id on the staff side) when the pet names match.
const localUpdatesFor = ({ pet_id, pet_name }) => localLiveUpdatesStore.get().filter((u) => (
  (pet_id && u.pet_id && String(u.pet_id) === String(pet_id)) || sameName(u.pet_name, pet_name)
));

const saveLocalLiveUpdate = async ({ booking_id, pet_id, pet_name, owner_name, title, caption, media, mime, sent_by, sent_by_name }) => {
  const record = {
    update_id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    booking_id,
    pet_id: pet_id || null,
    pet_name: pet_name || '',
    owner_name: owner_name || '',
    title,
    caption: caption || '',
    media_url: await shrinkPhoto(media),
    mime: 'image/jpeg',
    sent_by: sent_by || null,
    sent_by_name: sent_by_name || '',
    created_at: new Date().toISOString(),
    local: true,
  };
  let saved = localLiveUpdatesStore.set([record, ...localLiveUpdatesStore.get()].slice(0, MAX_LOCAL_UPDATES));
  // Storage full: drop the oldest half and try once more
  if (!saved) saved = localLiveUpdatesStore.set([record, ...localLiveUpdatesStore.get().slice(0, MAX_LOCAL_UPDATES / 2)]);
  if (!saved) throw { message: 'This device has no room left to save the photo. Please try again later.' };
  return { success: true, data: record, local: true };
};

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
// pet_name / owner_name / sent_by_name are only used by the local fallback.
export async function sendLiveUpdate({ token, booking_id, pet_id, pet_name, owner_name, title, caption, media, mime, sent_by, sent_by_name }) {
  const local = () => saveLocalLiveUpdate({ booking_id, pet_id, pet_name, owner_name, title, caption, media, mime, sent_by, sent_by_name });
  if (!token || !pet_id) return local();
  try {
    return await apiClient('tracking/live-updates', {
      method: 'POST',
      token,
      body: { booking_id, pet_id, title, caption, media, mime },
    });
  } catch (err) {
    // Route missing on this server (404) or server unreachable: keep the
    // update on this device instead of losing the photo. Real validation
    // errors (400, 403...) still reach the attendant.
    if (!err?.status || err.status === 404 || err.status >= 500) return local();
    throw err;
  }
}

// media_url on each record is a signed URL valid 10 minutes -- re-fetch on
// every list call, never cache it across a longer session.
// Merges the server's updates with any saved on this device (newest first).
export async function listLiveUpdates({ token, pet_id, pet_name }) {
  let remote = [];
  if (token && pet_id) {
    try {
      const res = await apiClient(`tracking/live-updates/${pet_id}`, { method: 'GET', token });
      if (res?.success && Array.isArray(res.data)) remote = res.data;
    } catch {
      // No route / server down: local updates below still show
    }
  }
  const data = [...remote, ...localUpdatesFor({ pet_id, pet_name })]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return { success: true, data };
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

export async function reassignKennel({ token, from_kennel_id, to_kennel_id }) {
  return apiClient('tracking/kennels/reassign', {
    method: 'POST',
    token,
    body: { from_kennel_id, to_kennel_id },
  });
}
