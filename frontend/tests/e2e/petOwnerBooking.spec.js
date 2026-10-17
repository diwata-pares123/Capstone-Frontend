// Phase 4: the real "Pet Owner books a service end-to-end" flow -- drives
// the actual rendered booking form (calendar, pet selection, pricing chips,
// waiver checkbox + file upload, submit) exactly as a real user would, then
// verifies against the real backend that the booking actually exists.
//
// GAP FIX: the submit button used to say "Add to Cart" and ALSO pushed the
// booking into the shop's cart/checkout flow, which created a second, fake
// local "order" alongside the real booking -- confirmed live, this made a
// real booking show up on the Orders tab instead of Bookings, and made
// Front Desk's Payments queue treat it as reference_type "order" instead
// of "booking". Fixed: submitBooking is now the only thing that happens --
// no cart line, no fake order, the button says "Confirm Booking", and the
// real Bookings list refetches immediately after success (no manual reload
// needed). The regression tests for all of that are below, after the
// original happy-path test.
//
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

// Registers a real pet, seeds it into the same localStorage key MyPetPage
// itself writes to (so the booking page's pet list shows it exactly as it
// would for a real returning user), navigates to the real booking form,
// and fills + submits it. Returns the real pet_id, final unique pet name,
// and token for ground-truth verification. Shared by every test below --
// the form-filling mechanics aren't what's different between them, only
// what's checked afterward.
//
// NOTE: petName is suffixed with a unique id before use. The Pet Owner
// test account is now a single persistent account shared across every
// run (so test data accumulates there instead of vanishing each run --
// see global-setup.js), which also means App.jsx's own pet list always
// reflects every pet this account has EVER registered, real backend
// fetch overwriting any local seed (App.jsx:499-524) -- a bare "E2E
// Booking Pet" name would collide with the same-named pet from an
// earlier run and make .pet-card text-matching ambiguous.
async function bookAGroomingService(page, petNamePrefix) {
  const petName = `${petNamePrefix} ${Date.now()}`;
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  const userName = await page.evaluate(() => localStorage.getItem('userName'));

  const petRes = await fetch('http://localhost:3000/api/qr-tracking/core/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  await page.evaluate(
    ({ userName, petId, petName }) => {
      localStorage.setItem(
        `pawsitive_pets_${userName}`,
        JSON.stringify([{ id: petId, name: petName, type: 'Dog', breed: 'Mixed', age: '2 years old', weight: '10 kg' }])
      );
      localStorage.setItem('bookingService', 'pawlor');
      localStorage.setItem('currentView', 'booking');
    },
    { userName, petId, petName }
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

  await page.locator('.pet-card', { hasText: petName }).click();

  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await page.getByRole('button', { name: /Bath & Blow-Dry/ }).click();

  await page.locator('.waiver-box input[type="checkbox"]').check();
  await page.locator('.waiver-upload-input').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));

  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await expect(submitBtn).toHaveText('Confirm Booking');
  await submitBtn.click();

  return { token, petId, petName };
}

test('a Pet Owner can fill out and submit a real grooming booking', async ({ page }) => {
  const { token, petId } = await bookAGroomingService(page, 'E2E Booking Pet');

  // Ground truth: ask the real backend whether the booking actually exists,
  // rather than trusting only the local confirmation popup.
  await expect(async () => {
    const res = await fetch('http://localhost:3000/api/booking/my-bookings?page_size=50', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(res.success).toBe(true);
    expect(res.data.some((b) => b.pet_id === petId)).toBe(true);
  }).toPass({ timeout: 10000 });
});

test('a confirmed booking shows up on My Bookings immediately, with no manual reload', async ({ page }) => {
  const { petName } = await bookAGroomingService(page, 'E2E Refetch Pet');

  // Dismiss the "Booking Confirmed" popup by staying here, then navigate to
  // My Bookings via the real nav -- not a page reload -- so this only
  // passes if onBookingSubmitted's live refetch actually works.
  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});
  await page.getByRole('button', { name: 'Bookings', exact: true }).click({ timeout: 8000 });
  await expect(page.locator('.booked-card', { hasText: petName })).toBeVisible({ timeout: 8000 });
});

test('a confirmed booking never creates a fake order on the Orders tab', async ({ page }) => {
  const { petName } = await bookAGroomingService(page, 'E2E No Fake Order Pet');

  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});
  await page.getByRole('button', { name: 'Orders', exact: true }).click({ timeout: 8000 });
  await page.waitForTimeout(1000);
  // The booking's pet name/service must never appear as an order line --
  // confirms there's no local-only "order" record created alongside the
  // real booking (the exact bug this regression test exists for).
  await expect(page.locator('.order-card', { hasText: petName })).toHaveCount(0);
  await expect(page.locator('.order-card', { hasText: 'Grooming Booking' })).toHaveCount(0);
});
