// Root-cause chain this file locks in, found while auditing the new
// payment-window feature's effect on Front Desk's own screens:
//
// 1) deriveDisplayStatus (FrontdeskView.jsx) and deriveStatus
//    (FrontdeskBookingsPage.jsx, shared with Manager via useClientBookings)
//    each had no branch for the real 'expired' status -- both fell through
//    to 'Upcoming'/'Pending', showing an auto-released booking identically
//    to a real one, with a fully live Confirm button.
// 2) Backend confirmed and fixed a real, previously-unguarded gap:
//    PATCH /booking/manage/:id/confirm now correctly rejects with 409 for
//    any booking whose status isn't 'pending' (covers expired, cancelled,
//    already-confirmed) -- live-tested on their side.
// 3) That exposed a second, pre-existing FE bug: handleConfirm applied its
//    optimistic "confirmed" state, wrote an audit log entry, and notified
//    the customer BEFORE (or regardless of) the real backend result, with
//    its catch block silently discarding any failure ("ignore backend sync
//    failure for the demo flow"). Harmless while confirm could never fail;
//    actively wrong now that it correctly can -- would have shown staff a
//    false "Confirmed ✓", logged a false audit entry, and told a customer
//    their booking was confirmed when the backend had just rejected it.
//
// All three are now fixed. This file proves: (a) an expired booking reads
// as "Expired" with no Confirm action anywhere, closing off the one way a
// user could reach (c)'s scenario through the real UI; and (b) the
// handleConfirm reordering itself, via the one real race it still protects
// against -- the row is still showing stale "Upcoming" client state when a
// confirm attempt is rejected (e.g. it expired in the background since the
// page last refreshed) -- surfaces the real error and applies nothing locally.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
test.use({ storageState: fs.existsSync(fdAuthFile) ? fdAuthFile : undefined });

async function createRealPendingBooking(petNamePrefix) {
  const poSession = JSON.parse(fs.readFileSync(path.join(__dirname, '.auth', 'petOwner.json'), 'utf-8'));
  const poToken = poSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
  const petName = `${petNamePrefix} ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 700 + attempt); // far outside other tests' date windows
    const bookingDate = d.toISOString().slice(0, 10);
    const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(submitRes.success).toBe(true);
  return { petName, bookingId };
}

// Bookings sort by booking_date, not created_at -- a far-future date (used
// here specifically to dodge other tests' date windows) can land many pages
// in, not necessarily page 1. Same real pagination other tests in this
// suite already need for the same reason.
async function findBookingById(token, bookingId) {
  for (let page = 1; page <= 20; page += 1) {
    const list = await fetch(`${BASE}/booking/manage/list?page_size=500&page=${page}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const found = list.bookings?.find((b) => b.booking_id === bookingId);
    if (found) return found;
    if (!list.bookings?.length || page >= (list.pagination?.total_pages || 1)) break;
  }
  return undefined;
}

test('an auto-released (expired) booking reads as "Expired", not "Upcoming"/"Pending", with no Confirm action anywhere', async ({ page }) => {
  // This view refetches the full real booking list (3,700+ rows, no
  // server-side date filter) on load and again on tab switch -- confirmed
  // by hand to genuinely settle around 14s, same documented slowness as
  // every other real Front Desk list test in this suite.
  test.setTimeout(120000);
  test.skip(!fs.existsSync(fdAuthFile), 'No Front Desk test credential available.');
  const { petName, bookingId } = await createRealPendingBooking('E2E Expired Display Pet');

  // Real booking, real "pending" status -- patched to look expired in-flight
  // (see file header: producing a genuinely expired one here would mean
  // waiting out the real 15-minute window).
  await page.route('**/booking/manage/list**', async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    const match = (json.bookings || []).find((b) => b.booking_id === bookingId);
    if (match) match.status = 'expired';
    await route.fulfill({ response, json });
  });

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();

  // Appointments (Dashboard / Today's Schedule) table.
  await page.locator('.frontdesk-search').fill(petName);
  const row = page.locator('tr', { hasText: petName });
  await expect(row).toBeVisible({ timeout: 40000 });
  await expect(row.getByText('Expired', { exact: true })).toBeVisible();
  await expect(row.getByRole('button', { name: 'Confirm', exact: true })).toHaveCount(0);
  await expect(row.getByRole('button', { name: 'Check In', exact: true })).toHaveCount(0);
  await expect(row.getByRole('button', { name: 'Window Expired' })).toBeVisible();

  // Client Bookings tab (shares deriveStatus with Manager's own view) --
  // has its own separate search box, distinct from the Appointments one.
  await page.getByRole('button', { name: /^Client Bookings/ }).click({ timeout: 15000 });
  await page.getByPlaceholder('Search client, pet, reference or staff').fill(petName);
  const cbRow = page.locator('tr', { hasText: petName });
  await expect(cbRow).toBeVisible({ timeout: 40000 });
  await expect(cbRow.getByText('Expired', { exact: true })).toBeVisible();
  await expect(cbRow.getByRole('button', { name: 'Confirm', exact: true })).toHaveCount(0);
  await expect(cbRow.getByRole('button', { name: 'Request Discount' })).toHaveCount(0);
});

test('a confirm rejected by the backend (stale client state) shows the real error and applies nothing locally', async ({ page }) => {
  test.setTimeout(120000);
  test.skip(!fs.existsSync(fdAuthFile), 'No Front Desk test credential available.');
  const { petName, bookingId } = await createRealPendingBooking('E2E Confirm Race Pet');
  const backendMessage = "This booking isn't pending anymore -- it may have expired, already been confirmed, or been cancelled.";

  // Only this one booking's confirm call is intercepted -- the list itself
  // is untouched, so the row still shows the real, live "Upcoming" state
  // right up until the click, simulating a stale read that raced a real
  // server-side transition.
  await page.route(`**/booking/manage/${bookingId}/confirm`, async (route) => {
    await route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ success: false, message: backendMessage, error_code: 'CONFLICT' }) });
  });

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();

  await page.locator('.frontdesk-search').fill(petName);
  const row = page.locator('tr', { hasText: petName });
  await expect(row).toBeVisible({ timeout: 40000 });
  await expect(row.getByRole('button', { name: 'Confirm', exact: true })).toBeVisible();

  let dialogMessage = '';
  page.once('dialog', async (dialog) => {
    dialogMessage = dialog.message();
    await dialog.accept();
  });

  await row.getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Confirm', exact: true }).click();
  await expect.poll(() => dialogMessage, { timeout: 8000 }).toContain(backendMessage);

  // Nothing was falsely applied: the row still shows the real, unconfirmed
  // state, not "Confirmed ✓".
  await expect(row.getByText('Confirmed ✓')).toHaveCount(0);
  await expect(row.getByRole('button', { name: 'Confirm', exact: true })).toBeVisible();

  // Ground truth: the real backend booking is still genuinely unconfirmed --
  // the mocked 409 never actually reached the backend, so this also proves
  // the mock didn't mask a real state change underneath it.
  const fdSession = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8'));
  const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
  const realBooking = await findBookingById(fdToken, bookingId);
  expect(realBooking?.status).toBe('pending');
});
