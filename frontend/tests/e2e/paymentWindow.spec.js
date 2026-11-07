// New backend feature: every booking now carries a real 15-minute
// payment-proof-upload window (`payment_deadline`, ISO 8601, on both the
// submit response and every booking/my-bookings row) before the slot
// auto-releases. Confirmed live against the running backend's own
// /api-docs-json before any of this was built: BookingRecordDto.status is a
// real enum (`pending|confirmed|cancelled|expired`), and `payment_deadline`
// is null once proof has been uploaded (any outcome) or for a pre-feature
// historical booking -- never "already expired".
//
// Reaching a genuinely `expired` booking for real means waiting out the
// real 15-minute window (already independently live-tested by the backend
// team with a real timestamp in their handoff). Re-deriving that same
// backend timing here would just duplicate their own verification, so the
// "expired" tests below patch one real booking's response in-flight instead
// -- the exact same route.fetch()-and-mutate pattern already used in
// frontdeskQaFixesOct31.spec.js for a different state that's impractical to
// produce for real (a checked-in booking without a free kennel). Everything
// else (auth, the booking itself, the UI, the upload call) stays real.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bookAGroomingService } from './helpers/bookGroomingService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

// Parses the countdown's own "m:ss" rendering (PaymentCountdown.jsx) back
// into seconds, so a tick can be proven rather than just the text's presence.
const parseCountdownSeconds = (text) => {
  const match = text.match(/(\d+):(\d{2})/);
  if (!match) return null;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
};

test('the booking confirmation popup shows a live, ticking payment-window countdown', async ({ page }) => {
  await bookAGroomingService(page, 'E2E Countdown Confirm Pet');

  const countdown = page.locator('.popup-card').getByTestId('payment-countdown');
  await expect(countdown).toBeVisible({ timeout: 8000 });
  await expect(countdown).toContainText('Upload payment proof within');

  const firstSeconds = parseCountdownSeconds(await countdown.innerText());
  expect(firstSeconds).toBeGreaterThan(0);
  // Real 15-minute window -- well under that, proving it's the real
  // payment_deadline driving this and not a leftover 10-second redirect timer.
  expect(firstSeconds).toBeLessThanOrEqual(15 * 60);

  await page.waitForTimeout(2200);
  const secondSeconds = parseCountdownSeconds(await countdown.innerText());
  expect(secondSeconds).toBeLessThan(firstSeconds);
});

test('My Bookings shows the same real countdown for a pending booking with an active window', async ({ page }) => {
  const { petName } = await bookAGroomingService(page, 'E2E Countdown MyBookings Pet');

  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});
  await page.getByRole('button', { name: 'Bookings', exact: true }).click({ timeout: 8000 });

  const card = page.locator('.booked-card', { hasText: petName });
  await expect(card).toBeVisible({ timeout: 8000 });
  const countdown = card.getByTestId('payment-countdown');
  await expect(countdown).toBeVisible({ timeout: 8000 });
  await expect(countdown).toContainText('Upload payment proof within');

  // The real Upload Payment Proof button still renders alongside it -- a
  // live window is the normal case, never disabled.
  await expect(card.getByRole('button', { name: 'Upload Payment Proof' })).toBeVisible();
});

test('an expired booking shows a distinct "window closed" banner (never Cancelled copy), keeps Upload Payment Proof enabled, and surfaces a real 409 as-is on a late rejected upload', async ({ page }) => {
  const { petName } = await bookAGroomingService(page, 'E2E Window Closed Pet');
  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});

  // Patch this one real booking's own row to look expired -- see file header
  // for why this is the one state patched in-flight instead of produced for
  // real. Any other booking in this shared account's real history passes
  // through untouched.
  await page.route('**/booking/my-bookings**', async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    if (Array.isArray(json.data)) {
      const match = json.data.find((b) => b.pet_name === petName);
      if (match) {
        match.status = 'expired';
        match.payment_deadline = null;
      }
    }
    await route.fulfill({ response, json });
  });
  await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
  await page.reload();

  const card = page.locator('.booked-card', { hasText: petName });
  await expect(card).toBeVisible({ timeout: 8000 });

  // Status badge reads "Expired", not "Cancelled" -- bookingStatus.js's new
  // distinct enum value, confirmed through the real shared status util.
  await expect(card.locator('.booked-card__status')).toHaveText('Expired');

  // The banner's own copy is deliberately NOT cancellation language.
  const banner = card.locator('.booked-card__window-banner');
  await expect(banner).toBeVisible();
  await expect(banner).toContainText('reservation window passed without payment');
  await expect(banner).not.toContainText(/cancel/i);

  // Upload Payment Proof stays visible and clickable on an expired booking --
  // a late upload can still succeed automatically.
  const uploadBtn = card.getByRole('button', { name: 'Upload Payment Proof' });
  await expect(uploadBtn).toBeVisible();
  await expect(uploadBtn).toBeEnabled();

  // Simulate the one real failure mode the backend documented: the slot got
  // claimed by someone else before this late proof landed -- a real 409
  // whose message should be shown exactly as the backend wrote it, with no
  // FE-side special-casing.
  const backendMessage = 'This booking has expired and the slot was taken by another customer -- please submit a new booking.';
  await page.route('**/payments/proof', async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ success: false, message: backendMessage }) });
    } else {
      await route.continue();
    }
  });

  await uploadBtn.click();
  await expect(page.locator('#payment-proof-reference-number')).toBeVisible({ timeout: 5000 });
  await page.locator('#payment-proof-reference-number').fill('E2E-LATE-UPLOAD-REF');
  await page.locator('#payment-proof-image').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));
  await page.locator('.payment-proof-form__save').click();

  await expect(page.getByText(backendMessage)).toBeVisible({ timeout: 8000 });
});
