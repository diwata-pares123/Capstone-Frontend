import { apiClient } from './apiClient';

/**
 * QR Tracking Service
 * Aligned with Gateway API Contract & Microservice CMD Payloads
 */

// Pet Profile Registration (creates the pet record in core.pets)
export async function registerPet({ token, ...petData }) {
  return apiClient('qr-tracking/core/pets', {
    method: 'POST',
    token,
    body: petData,
  });
}

// List the logged-in user's own pets (real backend records, real UUIDs)
export async function listMyPets({ token }) {
  return apiClient('qr-tracking/core/pets', {
    method: 'GET',
    token,
  });
}

// GAP FIX: this didn't exist until now -- editing a pet only ever updated
// local React state (App.jsx's onUpdatePet), never the real backend, so
// edits silently vanished on the next refetch/reload. Partial update --
// only send the fields that actually changed is fine too, backend only
// applies whatever's present on the body.
export async function updatePet({ token, pet_id, ...petData }) {
  return apiClient(`qr-tracking/core/pets/${pet_id}`, {
    method: 'PATCH',
    token,
    body: petData,
  });
}

// Soft-delete: Pet-Owner-only (403 on another owner's pet), 404 on a bad
// id, idempotent on a pet already deactivated. GET already excludes
// is_active: false pets, so no FE-side filtering is needed after this.
export async function deactivatePet({ token, pet_id }) {
  return apiClient(`qr-tracking/core/pets/${pet_id}/deactivate`, {
    method: 'PATCH',
    token,
  });
}

// Staff-only: list pets across every owner, with owner name/contact.
export async function listAllPets({ token, search, page, page_size }) {
  const query = {};
  if (search) query.search = search;
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('qr-tracking/core/pets/all', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// Dedicated QR Generation request
export async function generateQrCode({ token, pet_id }) {
  return apiClient('tracking/generate', {
    method: 'POST',
    token,
    body: { pet_id },
  });
}

// Camera Scanner QR Lookup
export async function lookupQrCode({ token, qr_string }) {
  return apiClient(`tracking/lookup/${encodeURIComponent(qr_string)}`, {
    method: 'GET',
    token,
  });
}

// Check-In Action Screen
export async function checkIn({ token, qr_string, service_request_id }) {
  return apiClient('tracking/check-in', {
    method: 'POST',
    token,
    body: { qr_string, service_request_id },
  });
}