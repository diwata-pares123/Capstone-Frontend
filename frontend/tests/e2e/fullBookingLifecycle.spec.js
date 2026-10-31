// Phase 8: the complete real booking journey in one continuous test --
// book -> pay the reservation fee -> Front Desk confirms + approves the
// fee -> check in -> check out -> revenue recognized correctly -> Leave
// Feedback unlocks -> feedback reaches both staff and public views.
//
// Every other spec file in this suite proves one SLICE of this journey in
// isolation (bookingPricing.spec.js: book -> fee -> check-in/out -> revenue,
// no feedback; feedbackFlow.spec.js: book -> check-in/out -> feedback, no
// payment proof step). This file exists because a bug can hide in the
// INTERACTION between steps that passes when each step is tested alone --
// e.g. something about approving the payment proof could theoretically
// interfere with the later feedback gate, or vice versa, and no existing
// test would catch that since none of them do both in the same run.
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
const TINY_PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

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

async function getCurrentMonthRevenueByCategory(boToken) {
  const now = new Date();
  const res = await fetch(`${BASE}/dashboard/executive`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
    body: JSON.stringify({ month: now.getMonth() + 1, year: now.getFullYear() }),
  }).then((r) => r.json());
  const byCategory = {};
  (res.revenue_breakdown || []).forEach((row) => { byCategory[row.category] = row.amount; });
  return byCategory;
}

test.describe('The complete real booking journey: book, pay, confirm, check in/out, revenue, feedback', () => {
  const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

  test('every step of one real booking, chained together, through the real UI where the Pet Owner is the actor', async ({ page }) => {
    test.setTimeout(90000);
    test.skip(!existsSync(boAuthFile) || !existsSync(fdAuthFile), 'Business Owner / Front Desk test credentials not available.');

    const boSession = JSON.parse(readFileSync(boAuthFile, 'utf-8'));
    const boToken = boSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));
    const petName = `Full Journey Pet ${Date.now()}`;

    // ── 1. Register the pet + real QR (needed for check-in later) ──
    const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
    }).then((r) => r.json());
    const qrRes = await fetch(`${BASE}/tracking/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id }),
    }).then((r) => r.json());

    // ── 2. Real baseline revenue, before anything else happens ──
    const categoryBefore = await getCurrentMonthRevenueByCategory(boToken);

    // ── 3. Pet Owner submits the real booking ──
    // Dog XL + Full Grooming -- distinctive catalog price, unlikely to
    // collide with concurrent activity.
    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog XL (19.01kg- 25kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);
    // GAP FIX: total_price is server-computed now -- read the real value
    // back instead of asserting a client-picked number.
    const bookingTotal = submitRes.total_price;
    expect(bookingTotal).toBe(1050);

    // ── 4. Pet Owner uploads payment proof for the ₱100 fee, through the
    //       real UI (not a raw API call) -- same modal used elsewhere,
    //       proving the fixed-fee UI still works mid-journey, not just in
    //       isolation. ──
    await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
    await page.reload();
    await page.waitForTimeout(2500);
    const card = page.locator('.booked-card', { hasText: petName });
    await expect(card).toBeVisible({ timeout: 8000 });
    await card.getByRole('button', { name: 'Upload Payment Proof' }).click();
    await expect(page.getByText('₱100.00')).toBeVisible();
    await page.locator('#payment-proof-reference-number').fill(`FULLJOURNEY-${Date.now()}`);
    await page.locator('#payment-proof-image').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));
    await page.waitForTimeout(500); // compressImage is async
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(card.getByText('Payment Pending Review')).toBeVisible({ timeout: 10000 });

    // ── 5. Front Desk confirms the booking (real service_request created) ──
    const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    // ── 6. Front Desk approves the ₱100 fee proof ──
    const proofsRes = await fetch(`${BASE}/payments/queue?page_size=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    const proof = proofsRes.data.find((p) => p.reference_type === 'booking' && p.reference_id === submitRes.booking_id);
    expect(proof).toBeTruthy();
    const approveRes = await fetch(`${BASE}/payments/${proof.proof_id}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ confirmed: true }),
    }).then((r) => r.json());
    expect(approveRes.success).toBe(true);

    // Fee approval alone must not move revenue yet.
    const categoryAfterFee = await getCurrentMonthRevenueByCategory(boToken);
    expect(categoryAfterFee.grooming ?? 0).toBe(categoryBefore.grooming ?? 0);

    // ── 7. Front Desk checks the pet in, then out -- the real completion ──
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: serviceRequestId }),
    }).then((r) => r.json());
    expect(checkInRes.success).toBe(true);
    const kennelId = checkInRes.data.assigned_kennel.kennel_id;

    const checkOutRes = await fetch(`${BASE}/tracking/check-out`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ kennel_id: kennelId }),
    }).then((r) => r.json());
    expect(checkOutRes.success).toBe(true);

    // ── 8. Revenue now reflects the FULL total, correctly categorized ──
    await expect(async () => {
      const categoryAfterCheckout = await getCurrentMonthRevenueByCategory(boToken);
      expect(categoryAfterCheckout.grooming ?? 0).toBeGreaterThanOrEqual((categoryBefore.grooming ?? 0) + bookingTotal);
    }).toPass({ timeout: 15000 });

    // ── 9. Pet Owner's own UI: booking now genuinely shows Completed ──
    await page.reload();
    await page.waitForTimeout(2500);
    await expect(page.locator('.booked-card', { hasText: petName }).locator('.booked-card__status')).toHaveText('Completed', { timeout: 8000 });

    // ── 10. Leave Feedback through the real UI ──
    await page.locator('.booked-card', { hasText: petName }).getByRole('button', { name: 'View Details' }).click();
    await expect(page.locator('.booking-details__status')).toHaveText('Completed', { timeout: 5000 });
    const uniqueComment = `Full journey feedback ${Date.now()}`;
    await page.getByText('Leave Feedback').click();
    await page.locator('svg[width="28"][height="28"]').nth(4).click(); // 5th star
    await page.locator('textarea').fill(uniqueComment);
    await page.getByRole('button', { name: /submit/i }).click();
    await expect(page.getByText('Leave Feedback')).toHaveCount(0, { timeout: 8000 });

    // ── 11. Feedback reaches both the staff aggregated view and the
    //        public landing page -- the very last link in the chain. A
    //        generous limit: this shared test account has accumulated a
    //        lot of real feedback today, and the list is most-recent-first
    //        but not guaranteed instant, so this also retries briefly. ──
    await expect(async () => {
      const mgrFeedback = await fetch(`${BASE}/feedback?limit=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      expect(mgrFeedback.data.some((f) => f.comments === uniqueComment)).toBe(true);
    }).toPass({ timeout: 10000 });

    await expect(async () => {
      const highlights = await fetch(`${BASE}/public/landing-highlights`).then((r) => r.json());
      expect(highlights.testimonials.some((t) => t.text === uniqueComment)).toBe(true);
    }).toPass({ timeout: 10000 });
  });
});
