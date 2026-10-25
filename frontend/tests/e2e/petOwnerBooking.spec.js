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
import { bookAGroomingService } from './helpers/bookGroomingService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('a Pet Owner can fill out and submit a real grooming booking', async ({ page }) => {
  const { token, petId } = await bookAGroomingService(page, 'E2E Booking Pet');

  // Ground truth: ask the real backend whether the booking actually exists,
  // rather than trusting only the local confirmation popup.
  await expect(async () => {
    // page_size=500 -- backend caps /booking/my-bookings at 500 server-side
    // regardless of what's asked for, so this is the real max, not a guess.
    const res = await fetch('http://localhost:3000/api/booking/my-bookings?page_size=500', {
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
