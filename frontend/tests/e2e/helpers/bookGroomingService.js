// Shared by petOwnerBooking.spec.js and bookingPricing.spec.js -- drives the
// real rendered booking form (calendar, pet selection, pricing chips, waiver
// checkbox + file upload, submit) exactly as a real Pet Owner would.
//
// NOTE: can't import src/services/bookingService.js here -- it (via
// apiClient.js) reads import.meta.env.VITE_API_BASE_URL, which only exists
// under Vite's own bundler, not Playwright's plain Node/ESM runtime (same
// reason global-setup.js calls fetch() directly instead of importing a
// service file). Ground-truth verification in callers uses a plain fetch
// call to the same real endpoints instead.
import { expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Registers a real pet, seeds it into the same localStorage key MyPetPage
// itself writes to (so the booking page's pet list shows it exactly as it
// would for a real returning user), navigates to the real booking form, and
// fills + submits it up to (but not including) the final submit click --
// callers click submit themselves so they can assert on its label/enabled
// state first if they need to. Returns the real pet_id, final unique pet
// name, and token for ground-truth verification.
//
// NOTE: petName is suffixed with a unique id before use. The Pet Owner test
// account is a single persistent account shared across every run (so test
// data accumulates there instead of vanishing each run -- see
// global-setup.js), which also means App.jsx's own pet list always reflects
// every pet this account has EVER registered, real backend fetch
// overwriting any local seed (App.jsx pets effect) -- a bare "E2E Booking
// Pet" name would collide with the same-named pet from an earlier run and
// make .pet-card text-matching ambiguous.
export async function fillOutGroomingBookingForm(page, petNamePrefix) {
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
  // picking "tomorrow + first slot" collided with earlier runs of this same
  // test on repeat (confirmed live: a later run failed verification after
  // an earlier run had already taken that exact slot). Randomizing the
  // month (via the calendar's own "next month" nav) and which day/slot is
  // picked, same fix the backend's own test suite already applies to this
  // same constraint.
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
  // GAP: the grooming-only "Style Reference" photo upload reuses the exact
  // same .waiver-upload-input class, so an unscoped selector now matches 2
  // inputs -- scope by the real accessible label text instead.
  await page.getByLabel('Upload Signed Waiver').setInputFiles(path.join(__dirname, '..', 'fixtures', 'dummy-waiver.png'));

  return { token, petId, petName };
}

// fillOutGroomingBookingForm + click submit -- the common case for callers
// that don't need to inspect the submit button before clicking it.
export async function bookAGroomingService(page, petNamePrefix) {
  const result = await fillOutGroomingBookingForm(page, petNamePrefix);
  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await expect(submitBtn).toHaveText('Confirm Booking');
  await submitBtn.click();
  return result;
}
