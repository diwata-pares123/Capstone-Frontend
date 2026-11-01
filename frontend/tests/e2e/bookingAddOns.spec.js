// GAP FIX: BookingDetailsPage.jsx has always had a live "Add-ons" row
// ({booking.addOns.join(', ')}), but it rendered nothing for any real
// booking -- the backend never persisted what a customer actually selected.
// Backend now returns add_on_keys (raw catalog keys, e.g. "nail_trim_file")
// on both GET /booking/my-bookings and GET /booking/manage/list, so
// App.jsx now maps add_on_keys -> addOns via getAddOnLabels() (see
// src/data/addOnCatalog.js, the single shared source for both the real
// add-on picker in ServiceBookingPage.jsx and this label lookup).
//
// Uses a fresh signup'd owner (same pattern as petTrackingNav.spec.js), not
// the shared petOwner fixture account -- confirmed live that account is
// currently deactivated (401/403 on login), so test.use({ storageState:
// '.auth/petOwner.json' }) can't be relied on right now regardless.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

test('a real add-on picked on the booking form shows up as its real label (not a raw key) on My Bookings and Booking Details', async ({ page }) => {
  test.setTimeout(60000);

  const ownerEmail = `fe-e2e-addon-owner-${Date.now()}@mailinator.com`;
  const ownerPassword = 'TestPass123!';
  await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword, name: 'FE E2E Addon Owner' }),
  }).then((r) => r.json());
  const ownerLogin = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword }),
  }).then((r) => r.json());
  const token = ownerLogin?.data?.access_token;
  const userId = ownerLogin?.data?.user?.user_id;
  expect(token).toBeTruthy();

  const petName = `Addon Test Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  await page.goto('/');
  await page.evaluate(
    ({ token, userId, petId, petName }) => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('role', 'pet_owner');
      localStorage.setItem('userName', 'FE E2E Addon Owner');
      localStorage.setItem('access_token', token);
      localStorage.setItem('user_id', userId || '');
      localStorage.setItem(
        'pawsitive_pets_FE E2E Addon Owner',
        JSON.stringify([{ id: petId, name: petName, type: 'Dog', breed: 'Mixed', age: '2 years old', weight: '10 kg' }])
      );
      localStorage.setItem('bookingService', 'pawlor');
      localStorage.setItem('currentView', 'booking');
    },
    { token, userId, petId, petName }
  );
  await page.reload();
  await page.waitForTimeout(1500);

  // Real booking.bookings slot-uniqueness constraint -- randomize month/day/
  // slot same as the existing bookGroomingService.js helper, to avoid
  // colliding with a slot an earlier run already took.
  const monthsAhead = 2 + Math.floor(Math.random() * 10);
  for (let i = 0; i < monthsAhead; i += 1) {
    await page.locator('.calendar-nav').nth(1).click();
  }
  const enabledDays = page.locator('.calendar-day:not([disabled])');
  const dayCount = await enabledDays.count();
  await enabledDays.nth(Math.floor(Math.random() * dayCount)).click();
  const enabledSlots = page.locator('.slot-btn:not([disabled])');
  const slotCount = await enabledSlots.count();
  await enabledSlots.nth(Math.floor(Math.random() * slotCount)).click();

  await page.locator('.pet-card', { hasText: petName }).click();
  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await page.getByRole('button', { name: /Bath & Blow-Dry/ }).click();

  // The real feature under test: pick a real add-on through the real
  // checkbox, same markup toggleAddOn()/selectedAddOns already drive.
  const addOnItem = page.locator('.add-on-item', { hasText: 'Nail Trim & File' });
  await addOnItem.locator('input[type="checkbox"]').check();
  await expect(page.getByText('Nail Trim & File').first()).toBeVisible();

  await page.locator('.waiver-box input[type="checkbox"]').check();
  await page.getByLabel('Upload Signed Waiver').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));

  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await submitBtn.click();

  // Ground truth: the real booking the form just submitted really carries
  // add_on_keys -- confirms the real checkbox reached the real backend, not
  // just the FE's own local label rendering.
  let bookingTotal;
  await expect(async () => {
    const res = await fetch(`${BASE}/booking/my-bookings?page_size=50`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const booking = res.data.find((b) => b.pet_name === petName);
    expect(booking).toBeTruthy();
    expect(booking.add_on_keys).toContain('nail_trim_file');
    bookingTotal = booking.total_price;
  }).toPass({ timeout: 10000 });

  // The real cross-view effect: My Bookings -> Booking Details shows the
  // real label, not the raw backend key.
  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});
  await page.getByRole('button', { name: 'Bookings', exact: true }).click({ timeout: 8000 });
  const card = page.locator('.booked-card', { hasText: petName });
  await expect(card).toBeVisible({ timeout: 8000 });
  await card.getByRole('button', { name: 'View Details' }).click();

  await expect(page.getByText('Add-ons')).toBeVisible({ timeout: 5000 });
  await expect(page.getByText('Nail Trim & File', { exact: false })).toBeVisible();
  const detailsText = await page.locator('body').textContent();
  expect(detailsText).not.toContain('nail_trim_file');
  if (bookingTotal) await expect(page.getByText(`₱${bookingTotal.toLocaleString()}`).first()).toBeVisible();
});
