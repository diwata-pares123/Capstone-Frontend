import { apiClient } from './apiClient';

/**
 * QR Tracking Service
 * Aligned with Gateway API Contract & Microservice CMD Payloads
 */

// Pet Profile Registration & QR Generation
export async function registerPet({ token, ...petData }) {
  return apiClient('/api/qr-tracking/generate', {
    method: 'POST',
    token,
    body: {
      cmd: 'generate_qr',
      ...petData,
    },
  });
}

// Dedicated QR Generation request
export async function generateQrCode({ token, pet_id }) {
  return apiClient('/api/qr-tracking/generate', {
    method: 'POST',
    token,
    body: {
      cmd: 'generate_qr',
      pet_id,
    },
  });
}

// Camera Scanner QR Lookup
export async function lookupQrCode({ token, qr_string }) {
  return apiClient(`/api/qr-tracking/lookup/${encodeURIComponent(qr_string)}`, {
    method: 'GET',
    token,
  });
}

// Check-In Action Screen
export async function checkIn({ token, qr_string, service_request_id }) {
  return apiClient('/api/qr-tracking/check-in', {
    method: 'POST',
    token,
    body: {
      cmd: 'process_check_in',
      qr_string,
      service_request_id,
    },
  });
}