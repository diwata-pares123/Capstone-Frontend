// New test case, not a bug fix: the backend redesigned the waiver flow this
// session (online-upload vs. manual-at-check-in, with automatic fallback to
// manual on rejection -- confirmed with the backend team that rejection never
// blocks check-in). This covers the real round trip through the actual UI:
// Pet Owner uploads a real signed waiver at booking time, Front Desk reviews
// it (verify or reject) through the real Waivers tab, and -- for the reject
// path -- the Pet Owner's own booking card reflects the fallback to manual
// signing, with check-in still succeeding.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bookAGroomingService } from './helpers/bookGroomingService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

// GAP: bookAGroomingService picks a random day/slot to dodge the real
// unique_booking_slot constraint, but after many hundreds of E2E runs today
// that random space is saturated enough to collide reliably -- confirmed
// live, a direct repro showed a real 409 "already booked" surfaced as a
// native alert() Playwright silently auto-dismisses, so the booking never
// exists and every ground-truth check downstream times out looking for it.
// Retrying with a fresh random pick (a new call) resolves it almost always.
async function bookWithRetry(page, petNamePrefix, attempts = 6) {
  for (let i = 0; i < attempts; i += 1) {
    const result = await bookAGroomingService(page, petNamePrefix);
    await page.waitForTimeout(800);
    try {
      const mine = await fetch(`${BASE}/booking/my-bookings?page_size=1000`, { headers: { Authorization: `Bearer ${result.token}` } }).then((r) => r.json());
      if (mine.data.some((b) => b.pet_id === result.petId)) return result;
    } catch {
      // fall through to retry
    }
  }
  throw new Error(`Booking never landed after ${attempts} attempts (likely repeated slot collisions).`);
}

// Drives the real booking form choosing "I'll sign it manually at check-in
// instead" -- can't reuse bookGroomingService.js's fillOutGroomingBookingForm
// here since it always fills+uploads the waiver file unconditionally; this
// mirrors its real-UI steps but picks the manual radio instead, confirming
// no waiver is ever submitted and a real pet/booking is still created.
async function bookChoosingManualWaiver(page, petNamePrefix, attempts = 6) {
  for (let i = 0; i < attempts; i += 1) {
    const petName = `${petNamePrefix} ${Date.now()}`;
    await page.goto('/');
    const token = await page.evaluate(() => localStorage.getItem('access_token'));
    const userName = await page.evaluate(() => localStorage.getItem('userName'));

    const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
    }).then((r) => r.json());
    const petId = petRes.pet_id;

    await page.evaluate(
      ({ userName, petId, petName }) => {
        localStorage.setItem('pawsitive_pets_' + userName, JSON.stringify([{ id: petId, name: petName, type: 'Dog', breed: 'Mixed', age: '2 years old', weight: '10 kg' }]));
        localStorage.setItem('bookingService', 'pawlor');
        localStorage.setItem('currentView', 'booking');
      },
      { userName, petId, petName }
    );
    await page.reload();

    const monthsAhead = 2 + Math.floor(Math.random() * 10);
    for (let m = 0; m < monthsAhead; m += 1) await page.locator('.calendar-nav').nth(1).click();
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
    await page.locator('.waiver-box', { hasText: "I'll sign it manually at check-in instead" }).locator('input[type="radio"]').check();
    // Choosing manual must not require a file -- the upload controls
    // shouldn't even be present once this is selected.
    await expect(page.locator('.waiver-upload-input[accept=".pdf,.png,.jpg,.jpeg"]')).toHaveCount(0);

    const submitBtn = page.locator('button.submit-btn');
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
    await page.waitForTimeout(800);

    const mine = await fetch(`${BASE}/booking/my-bookings?page_size=1000`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    if (mine.data.some((b) => b.pet_id === petId)) return { token, petId, petName };
  }
  throw new Error(`Booking never landed after ${attempts} attempts (likely repeated slot collisions).`);
}

test.describe('Waiver review: real upload, real Front Desk review, real fallback to manual on reject', () => {
  test('a verified waiver shows as Verified in the Front Desk review queue', async ({ page, browser }) => {
    test.setTimeout(120000);
    test.skip(!fs.existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const { token, petId, petName } = await bookWithRetry(page, 'Waiver Verify Pet');
    await page.waitForTimeout(1500);

    // Ground truth: a real pending waiver was created for the real booking
    // above (POST /booking/waiver went through, not silently local).
    const mine = await fetch(`${BASE}/booking/my-bookings?page_size=1000`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const bookingId = mine.data.find((b) => b.pet_id === petId)?.booking_id;
    expect(bookingId).toBeTruthy();

    const fdContext = await browser.newContext({ storageState: fdAuthFile });
    const fdPage = await fdContext.newPage();
    const fdToken = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8')).origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await expect(async () => {
      const waivers = await fetch(`${BASE}/booking/waivers?status=pending_review&pageSize=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      expect(waivers.data.some((w) => w.booking_id === bookingId)).toBe(true);
    }).toPass({ timeout: 10000 });

    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: 'Waivers', exact: true }).click();

    // Front Desk's own real booking list (2,000+ real rows, and growing)
    // takes several real seconds to load before this page's booking/pet/
    // customer join can resolve -- confirmed live, not a fixed short wait.
    // Widened again as real data volume has grown further since 20s was
    // last set.
    const row = fdPage.locator('tr', { hasText: petName });
    await expect(row).toBeVisible({ timeout: 35000 });
    await row.getByRole('button', { name: 'Verify', exact: true }).click();
    await fdPage.waitForTimeout(1000);

    // Ground truth: the real backend recorded the verification.
    await expect(async () => {
      const waivers = await fetch(`${BASE}/booking/waivers?pageSize=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const w = waivers.data.find((w) => w.booking_id === bookingId);
      expect(w?.status).toBe('verified');
    }).toPass({ timeout: 10000 });

    await fdContext.close();
  });

  test('a rejected waiver falls back to manual signing -- shown on the owner\'s own booking card, and check-in still succeeds', async ({ page, browser }) => {
    test.setTimeout(120000);
    test.skip(!fs.existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const { token, petId, petName } = await bookWithRetry(page, 'Waiver Reject Pet');
    await page.waitForTimeout(1500);

    // bookGroomingService.js's helper never generates a real QR for the pet
    // (it only registers the pet) -- check-in needs a real qr_string, so
    // generate one directly, same as every other spec in this suite that
    // drives a real check-in (e.g. feedbackFlow.spec.js).
    const qrRes = await fetch(`${BASE}/tracking/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petId }),
    }).then((r) => r.json());
    expect(qrRes.success).toBe(true);

    const mine = await fetch(`${BASE}/booking/my-bookings?page_size=1000`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const bookingId = mine.data.find((b) => b.pet_id === petId)?.booking_id;
    expect(bookingId).toBeTruthy();

    const fdSession = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    let waiverId;
    await expect(async () => {
      const waivers = await fetch(`${BASE}/booking/waivers?status=pending_review&pageSize=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const w = waivers.data.find((w) => w.booking_id === bookingId);
      expect(w).toBeTruthy();
      waiverId = w.waiver_id;
    }).toPass({ timeout: 10000 });

    // Reject through the real UI, not a raw API call -- proves the reject
    // modal's wording/flow actually works, not just the backend contract.
    const fdContext = await browser.newContext({ storageState: fdAuthFile });
    const fdPage = await fdContext.newPage();
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: 'Waivers', exact: true }).click();

    // Same growing-dataset slowness as the "verified" test above.
    const row = fdPage.locator('tr', { hasText: petName });
    await expect(row).toBeVisible({ timeout: 35000 });
    await row.getByRole('button', { name: 'Reject', exact: true }).click();
    await fdPage.locator('.waivers__modal textarea').fill('Signature illegible.');
    await fdPage.locator('.waivers__modal').getByRole('button', { name: 'Send', exact: true }).click();
    await fdPage.waitForTimeout(1000);

    // Ground truth: rejected server-side, with the reason recorded.
    await expect(async () => {
      const waivers = await fetch(`${BASE}/booking/waivers?pageSize=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const w = waivers.data.find((w) => w.waiver_id === waiverId);
      expect(w?.status).toBe('rejected');
      expect(w?.reject_reason).toContain('illegible');
    }).toPass({ timeout: 10000 });

    // The real point: check-in must NOT be blocked by the rejected waiver --
    // confirmed with the backend team this falls back to manual automatically.
    const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: confirmRes.service_request_id }),
    });
    expect(checkInRes.status).toBe(201);

    // The owner's own My Bookings card reflects the fallback, not a
    // re-upload prompt.
    await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
    await page.reload();
    await page.waitForTimeout(2000);
    const card = page.locator('.booked-card', { hasText: petName });
    await expect(card).toBeVisible({ timeout: 8000 });
    await expect(card).toContainText('Signing Waiver Manually at Check-In');
    await expect(card).toContainText('illegible');

    await fdContext.close();
  });

  test('choosing "I\'ll sign manually at check-in" submits no waiver at all, and check-in is unaffected', async ({ page }) => {
    test.setTimeout(90000);
    test.skip(!fs.existsSync(fdAuthFile), 'Front Desk test credentials not available.');

    const { token, petId } = await bookChoosingManualWaiver(page, 'Waiver Manual Pet');

    const qrRes = await fetch(`${BASE}/tracking/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petId }),
    }).then((r) => r.json());
    expect(qrRes.success).toBe(true);

    const mine = await fetch(`${BASE}/booking/my-bookings?page_size=1000`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const bookingId = mine.data.find((b) => b.pet_id === petId)?.booking_id;
    expect(bookingId).toBeTruthy();

    // Ground truth: no waiver record exists for this booking at all --
    // "manual" really does mean nothing was ever submitted, confirmed with
    // the backend team, not just a status that happens to be falsy.
    const fdSession = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
    const waivers = await fetch(`${BASE}/booking/waivers?pageSize=200`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    expect(waivers.data.some((w) => w.booking_id === bookingId)).toBe(false);

    // Confirmed with the backend team: a booking with no waiver at all is
    // completely unaffected -- check-in works exactly as before.
    const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: confirmRes.service_request_id }),
    });
    expect(checkInRes.status).toBe(201);
  });
});
