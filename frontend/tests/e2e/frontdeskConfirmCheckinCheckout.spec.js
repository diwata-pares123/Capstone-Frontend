// Phase 4: Front Desk's real confirm -> check-in -> check-out flow, driven
// through the actual UI (ConfirmModal gate on confirm/checkout, the real
// BelongingsModal on check-in). Setup (registering a pet + submitting a
// booking) goes through the real Pet Owner API directly -- that's its own
// already-tested flow, not what this test is verifying.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'frontDesk.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test('Front Desk can confirm, check in, and check out a real booking through the UI', async ({ page }) => {
  test.skip(!fs.existsSync(authFile), 'No Front Desk test credential available -- set FRONT_DESK_TEST_EMAIL/PASSWORD.');
  // Each action refetches the full booking list (5,000+ real rows, no
  // server-side date filter) before the UI settles -- confirmed by hand,
  // ~9s per step. Three real actions in one test need real headroom.
  test.setTimeout(180000);

  const ownerEmail = `fe-e2e-fd-owner-${Date.now()}@mailinator.com`;
  const ownerPassword = 'TestPass123!';
  await fetch('http://localhost:3000/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword, name: 'FE E2E FD Owner' }),
  }).then((r) => r.json());
  const ownerLogin = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword }),
  }).then((r) => r.json());
  const ownerToken = ownerLogin.data.access_token;

  const petName = `E2E FD Pet ${Date.now()}`;
  const petRes = await fetch('http://localhost:3000/api/qr-tracking/core/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());

  // GAP FIX (this test's own setup, not an app bug): registerPet alone
  // leaves qr_code_id null. The real app always calls generateQrCode right
  // after registration (MyPetPage.jsx) -- without it, handleCheckIn's real
  // path (`booking.petQrCodeId && ...`) is never true, and check-in/
  // check-out silently fall through to their local-only fake branches,
  // never touching the real backend at all. Confirmed live: omitting this
  // made every "Check In"/"Check Out" click in this test a no-op against
  // the real backend, while the UI still looked like it worked.
  const qrRes = await fetch('http://localhost:3000/api/tracking/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ pet_id: petRes.pet_id }),
  }).then((r) => r.json());
  expect(qrRes.success).toBe(true);

  // Random future date/time, same unique_booking_slot collision fix as
  // petOwnerBooking.spec.js -- this suite has run many times today.
  const daysOut = 2 + Math.floor(Math.random() * 300);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const dateStr = date.toISOString().slice(0, 10);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  const bookingRes = await fetch('http://localhost:3000/api/booking/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: dateStr, time_slot: timeStr, size: 'Dog Large (12.01 kg - 19kg)', type_option: 'Full Grooming' }),
  }).then((r) => r.json());
  expect(bookingRes.success).toBe(true);

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();

  await page.locator('.frontdesk-search').fill(petName);
  const row = page.locator('tr', { hasText: petName });
  // GAP FIX (test fragility, not app code): confirmed by reproducing in
  // isolation -- the real table has grown past 3,700 rows since this
  // timeout was set, and a fresh row now genuinely takes ~14s to settle,
  // same documented slowness as every other real Front Desk list test.
  await expect(row).toBeVisible({ timeout: 40000 });

  // Confirm -- gated by ConfirmModal, a second real click to actually fire.
  await row.getByRole('button', { name: 'Confirm', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Confirm', exact: true }).click();
  await expect(row.getByText('Confirmed ✓')).toBeVisible({ timeout: 30000 });
  // A real confirm success reopens the same modal with a real "assign staff
  // now?" follow-up (FrontdeskView.jsx's own pendingAction={type:'assign'})
  // -- dismiss it with "Later" so it doesn't block the next click.
  await page.locator('.confirm-modal').getByRole('button', { name: 'Later', exact: true }).click();

  // Check In -- gated by the real BelongingsModal. Its fields all have
  // working defaults (a free basket pre-selected, no required items/note),
  // so "Save & check in" alone is a valid real submission.
  await row.getByRole('button', { name: 'Check In', exact: true }).click();
  await page.getByRole('button', { name: 'Save & check in' }).click();
  await expect(row.getByText('In Progress', { exact: true })).toBeVisible({ timeout: 30000 });

  // Check Out -- gated by ConfirmModal again. Backend auto-assigned a real
  // kennel during check-in; this looks it up and releases it for real.
  await row.getByRole('button', { name: 'Check Out', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Check Out', exact: true }).click();
  // The internal derived status is 'Checked Out' (confirmed in
  // FrontdeskView.jsx's deriveDisplayStatus), but the actual visible label
  // for that status is relabeled to "Completed" at render time (line
  // ~772-773) -- asserting on what's really on screen, not the internal name.
  await expect(row.locator('.status-badge')).toHaveText('Completed', { timeout: 30000 });

  // Ground truth against the real backend, using the Front Desk's own
  // token (Pet Owner can't call this staff-only endpoint).
  const fdToken = await page.evaluate(() => localStorage.getItem('access_token'));
  // GAP FIX (test bug, not app code): GET /booking/manage/list hard-caps
  // page_size at 500 server-side (the same backend cap the app's own
  // listAllBookings() was fixed for earlier this session) -- the old
  // page_size=5000 here silently clamped to 500 and only ever checked the
  // first page, which this far-future-dated booking (bookings sort by
  // booking_date) could easily fall outside of now that the shared table
  // has grown past 3,700 rows. Paginate for real instead.
  async function findBooking() {
    for (let page = 1; page <= 20; page += 1) {
      const res = await fetch(`http://localhost:3000/api/booking/manage/list?page_size=500&page=${page}`, {
        headers: { Authorization: `Bearer ${fdToken}` },
      }).then((r) => r.json());
      const match = res.bookings?.find((b) => b.booking_id === bookingRes.booking_id);
      if (match) return match;
      if (!res.bookings?.length || page >= (res.pagination?.total_pages || 1)) return undefined;
    }
    return undefined;
  }
  await expect(async () => {
    const match = await findBooking();
    expect(match).toBeTruthy();
    expect(match.status).toBe('confirmed');
    // GAP FIX (backend): checkOutKennel used to only stamp check_out_timestamp,
    // leaving service_request_status stuck at 'checked_in' forever with
    // nothing in the app ever able to close it out. Now sets status:
    // 'completed' in the same write -- confirmed live, no FE change needed.
    expect(match.service_request_status).toBe('completed');
  }).toPass({ timeout: 30000 });
});
