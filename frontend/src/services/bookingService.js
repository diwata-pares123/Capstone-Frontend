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

export async function listBookings({ token, date, page, page_size }) {
  const query = {};
  if (date) query.date = date;
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('booking/manage/list', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// The logged-in Pet Owner's own bookings. Unlike booking/manage/list, this
// never includes service_request_id/assigned_staff_name — those are
// staff-only fields (confirmed via live Swagger).
export async function getMyBookings({ token, page, page_size }) {
  const query = {};
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('booking/my-bookings', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// Which slots are already taken for a date+service, system-wide (not just
// the logged-in owner's own bookings) -- lets the calendar cross out a slot
// before the owner picks it, instead of only finding out via submit/booking
// returning "This time slot is already booked".
export async function getBookingAvailability({ token, date, service_type }) {
  return apiClient('booking/availability', {
    method: 'GET',
    token,
    query: { date, service_type },
  });
}

export async function submitBooking({
  token,
  pet_id,
  service_type,
  booking_date,
  time_slot,
  total_price,
  amount_due_now,
}) {
  const body = { pet_id, service_type, booking_date, time_slot };
  // Sent only once backend confirms it accepts/persists these (see the
  // backend prompt for the "no price on bookings" gap) -- harmless to send
  // in the meantime since an unrecognized field is just ignored server-side.
  if (total_price != null) body.total_price = total_price;
  if (amount_due_now != null) body.amount_due_now = amount_due_now;
  return apiClient('booking/submit', {
    method: 'POST',
    token,
    body,
  });
}

export async function confirmBooking({ token, booking_id }) {
  return apiClient(`booking/manage/${booking_id}/confirm`, {
    method: 'PATCH',
    token,
  });
}

// The confirmation step happens FE-side via the ConfirmModal before this is
// ever called, so we send confirmed: true on this one real call rather than
// doing a separate unconfirmed probe request first.
export async function cancelBooking({ token, booking_id }) {
  return apiClient(`booking/manage/${booking_id}/cancel`, {
    method: 'PATCH',
    token,
    body: { confirmed: true },
  });
}
