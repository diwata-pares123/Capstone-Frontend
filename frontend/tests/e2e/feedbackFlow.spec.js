// Phase 7: regression coverage for a real, significant bug found and fixed
// this session -- "Leave Feedback" could never appear for ANY real booking,
// no matter how genuinely complete the service was.
//
// Root cause: App.jsx's apiMyBookings mapping (and ManagerView.jsx's own
// Today's Schedule mapping) read the booking's own `status` field, which
// only ever moves through pending/confirmed/cancelled -- confirmed live,
// it stays "confirmed" forever even after a real check-in/check-out. The
// actual completion signal lives in a separate field, `service_request_
// status` (checked_in/under_care/completed/closed), which normalizeStatus()
// in utils/bookingStatus.js was already written to handle, but neither
// mapping ever actually read it. So canLeaveFeedback (BookingDetailsPage.jsx,
// gated on normalizedStatus === 'Completed') could never become true, and
// Today's Schedule could never show "In Progress"/"Completed" either --
// everything just sat at "Upcoming" until cancelled.
//
// Also verified live: real submitted feedback genuinely propagates to the
// public landing page's testimonials (GET /public/landing-highlights,
// no auth) and to ManagerFeedbackPage's aggregated view -- both confirmed
// with a distinctive, traceable comment string before this file was written.
//
// NOTE: can't import src/services/*.js here -- see petOwnerBooking.spec.js's
// header comment for why. Plain fetch calls to the same real endpoints
// instead, same as every other spec file in this suite.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];
function randomFutureBookingSlot() {
  const monthsAhead = 2 + Math.floor(Math.random() * 10);
  const date = new Date();
  date.setMonth(date.getMonth() + monthsAhead, 1 + Math.floor(Math.random() * 27));
  const bookingDate = date.toISOString().slice(0, 10);
  const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
  return { bookingDate, timeSlot };
}

test.describe('Feedback only becomes available after a booking is genuinely completed', () => {
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

  test('a real check-in/check-out completion unlocks Leave Feedback through the real UI, and the submitted feedback reaches the public landing page', async ({ page }) => {
    test.setTimeout(60000);
    test.skip(!existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));

    const petName = `Feedback Gate Pet ${Date.now()}`;
    const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
    }).then((r) => r.json());
    const petId = petRes.pet_id;
    const qrRes = await fetch(`${BASE}/tracking/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petId }),
    }).then((r) => r.json());

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Small (7kg & Below)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);

    const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    // Real check-in: before this, the booking stays "Upcoming" in the UI --
    // no UI assertion needed here, the point is reaching true completion.
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: serviceRequestId }),
    }).then((r) => r.json());
    expect(checkInRes.success).toBe(true);
    const kennelId = checkInRes.data.assigned_kennel.kennel_id;

    // Real check-out -- THIS is the moment that should unlock feedback.
    const checkOutRes = await fetch(`${BASE}/tracking/check-out`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ kennel_id: kennelId }),
    }).then((r) => r.json());
    expect(checkOutRes.success).toBe(true);

    await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
    await page.reload();
    await page.waitForTimeout(2500);

    const card = page.locator('.booked-card', { hasText: petName });
    await expect(card).toBeVisible({ timeout: 8000 });
    // The regression itself: this badge used to be permanently stuck on
    // "Upcoming" no matter how complete the real service was.
    await expect(card.locator('.booked-card__status')).toHaveText('Completed', { timeout: 8000 });

    await card.getByRole('button', { name: 'View Details' }).click();
    await expect(page.locator('.booking-details__status')).toHaveText('Completed', { timeout: 5000 });

    const uniqueComment = `E2E feedback flow ${Date.now()}`;
    await page.getByText('Leave Feedback').click();
    await page.locator('svg[width="28"][height="28"]').nth(4).click(); // 5th star
    await page.locator('textarea').fill(uniqueComment);
    await page.getByRole('button', { name: /submit/i }).click();

    // Real backend round trip: no local-only success state possible here,
    // submitReview either succeeds against the real service_request_id or
    // the "Leave Feedback" form stays open with an error.
    await expect(page.getByText('Leave Feedback')).toHaveCount(0, { timeout: 8000 });

    // Propagation: confirmed to reach the real public landing page,
    // no auth, the exact endpoint LandingPage.jsx itself calls.
    await expect(async () => {
      const highlights = await fetch(`${BASE}/public/landing-highlights`).then((r) => r.json());
      expect(highlights.testimonials.some((t) => t.text === uniqueComment)).toBe(true);
    }).toPass({ timeout: 10000 });
  });

  test('a booking cancelled after being confirmed still shows Cancelled, not Upcoming', async ({ page }) => {
    test.skip(!existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));

    const petName = `Cancel Status Pet ${Date.now()}`;
    const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
    }).then((r) => r.json());

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Small (7kg & Below)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);

    // Confirming first is what creates a real service_request with its own
    // service_request_status -- confirmed live, cancelling AFTER this point
    // sets the booking's own status to "cancelled" but leaves
    // service_request_status exactly as it was ("pending", never cleared).
    // A naive "prefer service_request_status when present" mapping would
    // wrongly resurrect this as "Upcoming" instead of "Cancelled".
    const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);

    const cancelRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/cancel`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ confirmed: true }),
    }).then((r) => r.json());
    expect(cancelRes.success).toBe(true);

    await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
    await page.reload();
    await page.waitForTimeout(2500);

    const card = page.locator('.booked-card', { hasText: petName });
    await expect(card).toBeVisible({ timeout: 8000 });
    await expect(card.locator('.booked-card__status')).toHaveText('Cancelled', { timeout: 8000 });
  });

  // Backend handoff confirmed actioned: POST /feedback now independently
  // validates service_request_id is completed/closed server-side, rejecting
  // with 409 otherwise -- closing the gap where a direct API call (bypassing
  // the frontend's own canLeaveFeedback gate entirely) could previously
  // attach feedback to a booking that was never actually completed. This
  // test hits the real endpoint directly, the same way such a bypass would,
  // and confirms the backend itself now refuses it -- not just the UI.
  test('submitting feedback for a service_request that is not yet completed is rejected by the backend itself, independent of the UI gate', async ({ page }) => {
    test.skip(!existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));

    const petName = `Premature Feedback Pet ${Date.now()}`;
    const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
    }).then((r) => r.json());

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Small (7kg & Below)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);

    // Confirm only -- this creates a real service_request_id, but its
    // service_request_status is "pending", nowhere near completed/closed.
    const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    const feedbackRes = await fetch(`${BASE}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ service_request_id: serviceRequestId, rating: 5, comments: 'This should be rejected.' }),
    });
    expect(feedbackRes.status).toBe(409);
  });
});
