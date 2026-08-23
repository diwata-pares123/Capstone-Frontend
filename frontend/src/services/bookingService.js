import { apiClient } from './apiClient';

/**
 * Booking service
 */

export async function submitWaiver({ token, booking_id, pet_id, waiver_content, signature_data }) {
  return apiClient('booking/waiver', {
    method: 'POST',
    token,
    body: { booking_id, pet_id, waiver_content, signature_data },
  });
}

export async function listBookings({ token, date }) {
  return apiClient('booking/manage/list', {
    method: 'GET',
    token,
    query: date ? { date } : undefined,
  });
}

export async function submitBooking({
  token,
  pet_id,
  service_type,
  booking_date,
  time_slot,
}) {
  return apiClient('booking/submit', {
    method: 'POST',
    token,
    body: { pet_id, service_type, booking_date, time_slot },
  });
}

export async function confirmBooking({ token, booking_id }) {
  return apiClient(`booking/manage/${booking_id}/confirm`, {
    method: 'PATCH',
    token,
  });
}
