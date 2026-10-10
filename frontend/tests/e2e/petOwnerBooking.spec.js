// Phase 4: the real "Pet Owner books a service end-to-end" flow -- drives
// the actual rendered booking form (calendar, pet selection, pricing chips,
// waiver checkbox + file upload, submit) exactly as a real user would, then
// verifies against the real backend that the booking actually exists.
//
// ServiceBookingPage.jsx's submit button says "Add to Cart", but reading
// its handleSubmit (confirmed via source): when a real pet_id + token are
// present, it calls the real submitBooking() endpoint directly -- "Add to
// Cart" here just records the already-real booking as a payment-tracking
// line item locally, it does not create a second, separate backend record.
// NOTE: can't import src/services/bookingService.js here -- it (via
// apiClient.js) reads import.meta.env.VITE_API_BASE_URL, which only exists
// under Vite's own bundler, not Playwright's plain Node/ESM runtime (same
// reason global-setup.js calls fetch() directly instead of importing a
// service file). Ground-truth verification below uses a plain fetch call
// to the same real endpoint instead.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('a Pet Owner can fill out and submit a real grooming booking', async ({ page }) => {
  // Register a real pet via the API first (setup, not what's under test --
  // the Add Pet form is its own flow, not part of this one) and seed it
  // into the same localStorage key MyPetPage itself writes to, so the
  // booking page's pet list shows it exactly as it would for a real user
  // who had already added a pet earlier.
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  const userName = await page.evaluate(() => localStorage.getItem('userName'));

  const petRes = await fetch('http://localhost:3000/api/qr-tracking/core/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: 'E2E Booking Pet', species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  await page.evaluate(
    ({ userName, petId }) => {
      localStorage.setItem(
        `pawsitive_pets_${userName}`,
        JSON.stringify([{ id: petId, name: 'E2E Booking Pet', type: 'Dog', breed: 'Mixed', age: '2 years old', weight: '10 kg' }])
      );
      localStorage.setItem('bookingService', 'pawlor');
      localStorage.setItem('currentView', 'booking');
    },
    { userName, petId }
  );
  await page.reload();

  // booking.bookings has a real "unique_booking_slot" constraint (one
  // booking per exact date+time+service_type, system-wide) -- always
  // picking "tomorrow + first slot" collided with earlier runs of this
  // same test on repeat (confirmed live: a later run failed verification
  // after an earlier run had already taken that exact slot). Randomizing
  // the month (via the calendar's own "next month" nav) and which day/slot
  // is picked, same fix the backend's own test suite already applies to
  // this same constraint.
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

  await page.locator('.pet-card', { hasText: 'E2E Booking Pet' }).click();

  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await page.getByRole('button', { name: /Bath & Blow-Dry/ }).click();

  await page.locator('.waiver-box input[type="checkbox"]').check();
  await page.locator('.waiver-upload-input').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));

  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await submitBtn.click();

  // Ground truth: ask the real backend whether the booking actually exists,
  // rather than trusting only the local "Added to Cart" popup.
  await expect(async () => {
    const res = await fetch('http://localhost:3000/api/booking/my-bookings?page_size=50', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(res.success).toBe(true);
    expect(res.data.some((b) => b.pet_id === petId)).toBe(true);
  }).toPass({ timeout: 10000 });
});
