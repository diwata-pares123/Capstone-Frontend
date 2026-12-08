import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';
import { discountRequestStore } from '../utils/operationsStore.js';

// With no token (staff demo sign-in) these actions are kept in localStorage,
// in the same shape the API returns, instead of failing with "No token provided".
const localAvailabilityBlocks = createLocalStore('pawsitive_local_availability_blocks', []);
const SERVICE_TYPE_ID = { grooming: 1, boarding: 2, daycare: 3, training: 4, vet_consultations: 5 };

/**
 * Booking service
 */

// GAP FIX: the backend redesigned this -- a waiver is now a real scanned/
// photographed signed document (scan_base64 + mime_type), not a text
// signature_data blob. Uploading one is the Pet Owner's "sign now" choice;
// skipping it entirely means "I'll sign manually at check-in" -- both are
// valid, this call is only made for the former.
export async function submitWaiver({ token, booking_id, pet_id, waiver_content, scan_base64, mime_type }) {
  return apiClient('booking/waiver', {
    method: 'POST',
    token,
    body: { booking_id, pet_id, waiver_content, scan_base64, mime_type },
  });
}

// GAP FIX: ServiceBookingPage.jsx's style-reference photo/notes used to go
// straight to localStorage (groomingStore.js) and never reach the groomer --
// this is the real backend call behind it, same upload pattern as submitWaiver.
export async function submitStyleReference({ token, booking_id, pet_id, notes, image_base64, mime_type }) {
  return apiClient('booking/style-reference', {
    method: 'POST',
    token,
    body: { booking_id, pet_id, notes, image_base64, mime_type },
  });
}

// Staff-only (Frontdesk/Manager/Business Owner) review queue. scan_url on
// each record is a signed URL, valid 10 minutes.
export async function listWaivers({ token, status, page, pageSize }) {
  const query = {};
  if (status) query.status = status;
  if (page) query.page = page;
  if (pageSize) query.pageSize = pageSize;
  return apiClient('booking/waivers', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// decision: 'verified' | 'rejected'. reject_reason required when rejecting.
// Rejecting does NOT block check-in -- it falls back to manual signing.
export async function reviewWaiver({ token, waiver_id, decision, reject_reason }) {
  return apiClient(`booking/waiver/${waiver_id}/review`, {
    method: 'PATCH',
    token,
    body: { decision, reject_reason, confirmed: true },
  });
}

export async function listBookings({ token, date, from_date, to_date, page, page_size }) {
  const query = {};
  if (date) query.date = date;
  if (from_date) query.from_date = from_date;
  if (to_date) query.to_date = to_date;
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('booking/manage/list', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}

// GAP FIX: booking/manage/list now hard-caps page_size at 500 server-side
// (an unbounded page_size was fanning out into 40-60+ concurrent lookup
// queries per request as the real table grew past 3,400 rows) -- every
// caller that used to request one oversized page (date-less views needing
// the full set: Client Bookings, Staff Assignments) now silently got only
// the first 500 of 3,000+ real bookings, with nothing missing from the UI's
// own perspective to signal it. Real pagination instead, same end shape
// (one flat array) callers already expect -- zero UI change either way.
//
// GAP FIX, 2026-12-01: the real table has since grown past 7,376 rows (16
// pages at page_size 500) and the same failure mode resurfaced one layer
// in -- getBookingList's own resolveNames fires 4 lookup types x
// ceil(page_size/150) parallel chunks EACH (fetchChunked's own
// CHUNK_SIZE=150), so page_size=500 means 16 concurrent Supabase queries
// per page, 16 pages in a row. Confirmed live: pages took anywhere from
// 7s to 24s each, and page 6 of 16 eventually hit a genuine 500
// (SERVICE_ERROR, retryable) after 27.8s -- and this loop discarded every
// already-fetched page the instant that one page failed, which is exactly
// why Client Bookings/Waivers/Staff Assignments showed zero data on
// refresh. Two changes: (1) page_size dropped to 150 (matching
// CHUNK_SIZE exactly, so each lookup type needs only 1 chunk -- a 4x cut
// in concurrent queries per page, at the cost of more, much lighter,
// pages overall); (2) a failed page gets a couple of retries before being
// treated as fatal, and once at least one page has already succeeded, a
// later page's final failure degrades to a partial result (whatever was
// fetched, flagged `partial: true`) instead of wiping out everything --
// only a failure on the very first page (zero real data in hand) is still
// a hard failure.
// GAP FIX, 2026-12-01 (follow-up): tried fetching pages in bounded
// concurrent batches (3 at a time, ~12 concurrent Supabase queries) to cut
// down the ~81s sequential wall-clock time on the real 7,700+-row table.
// Tested directly against the real production VM via an SSH tunnel
// (2 CPU, ~1GB free RAM, confirmed under genuine memory pressure --
// 569MB already swapped) before shipping, per standing practice -- and it
// made things WORSE, not better: 105.6s total versus the sequential
// version's 81s, despite zero failures either way. On a VM this
// resource-constrained, more concurrent async work competes for the same
// 2 CPUs and causes scheduling/connection contention rather than real
// parallelism gains. Reverted to strictly sequential, which is both the
// proven-safe AND the empirically faster option here -- the real fix for
// the remaining ~81s wait is eliminating the need to fetch all 7,700+ rows
// in the first place (server-side date-range filtering), not parallelizing
// a fetch this VM can't actually run concurrently.
const PAGE_RETRY_ATTEMPTS = 3;
const PAGE_RETRY_DELAY_MS = 1500;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GAP FIX, 2026-12-01: fromDate/toDate (inclusive both ends) let a caller
// that only needs a bounded range -- e.g. Client Bookings' own date filter
// -- skip paging through the entire table. Omitted, this is byte-identical
// to before (every page, same as always).
export async function listAllBookings({ token, fromDate, toDate }) {
  let page = 1;
  let all = [];
  for (let i = 0; i < 60; i += 1) {
    let res = null;
    for (let attempt = 1; attempt <= PAGE_RETRY_ATTEMPTS; attempt += 1) {
      res = await listBookings({ token, page, page_size: 150, from_date: fromDate, to_date: toDate }).catch(() => null);
      if (res?.success && Array.isArray(res.bookings)) break;
      if (attempt < PAGE_RETRY_ATTEMPTS) await sleep(PAGE_RETRY_DELAY_MS);
    }
    if (!res?.success || !Array.isArray(res.bookings)) {
      // A page failed even after retries. If earlier pages already
      // succeeded, surface what we have rather than throwing it all away.
      return { success: all.length > 0, bookings: all, partial: all.length > 0 };
    }
    all = all.concat(res.bookings);
    const totalPages = res.pagination?.total_pages || 1;
    if (page >= totalPages) break;
    page += 1;
  }
  return { success: true, bookings: all };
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

// Real source of truth for sizes/type_options/training_types/add_ons and
// their prices -- the same data computeBookingPrice uses server-side.
// ServiceBookingPage.jsx fetches this once to drive its form/preview total
// instead of the hardcoded config it used to be the only source for.
export async function getPricingCatalog({ token }) {
  return apiClient('booking/pricing-catalog', {
    method: 'GET',
    token,
  });
}

// Frontdesk-only: request a discretionary discount on a pending/confirmed
// booking, for Business Owner approval. The discount amount is resolved
// server-side from the booking's real total_price -- never self-reported.
export async function requestDiscount({ token, booking_id, percent, reason }) {
  if (!token) {
    const request = { id: `disc-${Date.now()}`, bookingId: booking_id, percent, reason, requestedAt: new Date().toISOString(), status: 'pending' };
    discountRequestStore.update((all) => [request, ...all]);
    return { success: true, data: request };
  }
  return apiClient(`booking/manage/${booking_id}/discount/request`, {
    method: 'PATCH',
    token,
    body: { percent, reason },
  });
}

// Business Owner-only: approve or reject a pending discount request.
export async function reviewDiscount({ token, booking_id, decision, note }) {
  return apiClient(`booking/manage/${booking_id}/discount/review`, {
    method: 'PATCH',
    token,
    body: { confirmed: true, decision, note },
  });
}

// Staff-only. Manually assign/reassign/unassign the Attendant/Groomer
// handling a confirmed booking, overriding the auto-balanced pick. Pass
// staff_id: null (or omit) to unassign. Locked once the booking is completed.
export async function reassignStaff({ token, booking_id, staff_id }) {
  // The assignment itself is already kept locally by the caller
  if (!token) return { success: true, data: { booking_id, staff_id } };
  return apiClient(`booking/manage/${booking_id}/assign-staff`, {
    method: 'PATCH',
    token,
    body: { staff_id },
  });
}

// Staff-only. Closes a whole day (omit `time`), one specific "HH:MM" slot
// (pass `time`), for one service (pass `service`) or all of them (omit it).
// Never touches a booking already confirmed in a blocked slot.
export async function createAvailabilityBlock({ token, date, service, time, reason }) {
  if (!token) {
    const block = { block_id: `blk-${Date.now()}`, block_date: date, service_type_id: service ? SERVICE_TYPE_ID[service] ?? null : null, time_slot: time || null, reason: reason || null };
    localAvailabilityBlocks.update((all) => [...all, block]);
    return { success: true, data: block };
  }
  return apiClient('booking/availability/block', {
    method: 'POST',
    token,
    body: { date, service, time, reason },
  });
}

// Staff-only: every current/future block, across all services/dates.
export async function listAvailabilityBlocks({ token }) {
  if (!token) return { success: true, data: localAvailabilityBlocks.get() };
  return apiClient('booking/availability/blocks', {
    method: 'GET',
    token,
  });
}

// Reopens a day or time slot by removing its block.
export async function removeAvailabilityBlock({ token, block_id }) {
  if (!token) {
    localAvailabilityBlocks.update((all) => all.filter((b) => b.block_id !== block_id));
    return { success: true };
  }
  return apiClient(`booking/availability/block/${block_id}`, {
    method: 'DELETE',
    token,
  });
}

export async function submitBooking({
  token,
  pet_id,
  service_type,
  booking_date,
  time_slot,
  size,
  type_option,
  hourly_duration,
  training_type,
  add_on_keys,
  total_price,
}) {
  // GAP FIX: total_price used to be required and client-computed -- the
  // backend now computes it server-side (confirmed live field-for-field
  // against GET /booking/pricing-catalog) from size/type_option/
  // hourly_duration/training_type/add_on_keys, and ignores a client-sent
  // total_price for every service_type except 'essentials' (no catalog for
  // that one, not reachable from this FE's booking form at all). amount_due_now
  // is also never sent -- the backend sets it itself as a fixed ₱100
  // reservation fee on every booking.
  return apiClient('booking/submit', {
    method: 'POST',
    token,
    body: { pet_id, service_type, booking_date, time_slot, size, type_option, hourly_duration, training_type, add_on_keys, total_price },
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
