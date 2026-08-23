import { apiClient } from './apiClient';

/**
 * QR Tracking service
 * Roles: Pet Registration (1,2,4), QR Generation (1,2),
 *        QR Lookup (1,2,3), Check-In (1,2)
 */

export async function registerPet({ token, ...petData }) {
  return apiClient('qr-tracking/core/pets', {
    method: 'POST',
    token,
    body: petData,
  });
}

export async function generateQrCode({ token, pet_id }) {
  return apiClient('qr-tracking/generate', {
    method: 'POST',
    token,
    body: { pet_id },
  });
}

export async function lookupQrCode({ token, qr_string }) {
  return apiClient(`qr-tracking/lookup/${encodeURIComponent(qr_string)}`, {
    method: 'GET',
    token,
  });
}

export async function checkIn({ token, qr_string, service_request_id }) {
  return apiClient('qr-tracking/check-in', {
    method: 'POST',
    token,
    body: { qr_string, service_request_id },
  });
}
