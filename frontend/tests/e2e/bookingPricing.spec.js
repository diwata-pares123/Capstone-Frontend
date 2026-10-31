// Phase 6: regression coverage for the real booking-pricing flow added this
// session, confirmed live against the real backend before being written.
//
// GAP FIX (server-side pricing migration): POST /booking/submit no longer
// accepts a client-sent total_price for grooming/boarding/training/
// vet_consultations/daycare -- the backend now computes it itself from the
// raw selection fields (size/type_option/hourly_duration/training_type/
// add_on_keys) and returns the real total_price (+ an unpriced_addons array)
// in the 201 response. See bookingPricingMigration.spec.js for dedicated
// coverage of that computation itself, across every service type; this file
// keeps its original scope:
//
// 1) amount_due_now is never sent; the backend sets it itself as a fixed
//    ₱100 reservation fee on every booking and ignores a client-sent value.
//    Both total_price and amount_due_now are returned on GET
//    /booking/my-bookings.
// 2) Payment proof for a booking no longer asks the Pet Owner to
//    self-report an amount -- the backend resolves it from the booking's
//    own amount_due_now (always ₱100) and ignores anything sent for that
//    field. The upload modal shows this fixed amount read-only instead of
//    an editable input.
// 3) Revenue recognition: a booking's full total_price is counted as
//    revenue exactly once, automatically, the moment its service request
//    completes (the real front-desk check-in -> check-out event) -- NOT at
//    submission, and NOT when the ₱100 reservation fee is approved. A shop
//    order's full amount still counts at payment approval, same as before
//    this change -- unaffected, verified side by side with the booking
//    case so a regression in one can't hide behind the other passing.
//
// Every assertion below was independently verified via direct API calls
// before this file was written (see conversation), including the exact
// revenue deltas, so the numbers here are not guesses.
//
// NOTE: can't import src/services/*.js here -- see petOwnerBooking.spec.js's
// header comment for why. Plain fetch calls to the same real endpoints
// instead, same as every other spec file in this suite.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { fillOutGroomingBookingForm } from './helpers/bookGroomingService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const TINY_PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

async function login(email, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  return res?.data?.access_token;
}

async function registerPetWithQr(token, name) {
  const pet = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  const qr = await fetch(`${BASE}/tracking/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ pet_id: pet.pet_id }),
  }).then((r) => r.json());
  return { petId: pet.pet_id, qrString: qr.qr_string };
}

// booking.bookings has a real "unique_booking_slot" constraint (one booking
// per exact date+time+service_type, system-wide) -- a hardcoded date+time
// here would collide with itself on every re-run (confirmed live: this file
// originally used fixed dates and every one of them failed on the second
// run, having already been taken by the first). Same random-future-slot
// fix already used by bookAGroomingService in helpers/bookGroomingService.js.
const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];
function randomFutureBookingSlot() {
  const monthsAhead = 2 + Math.floor(Math.random() * 10);
  const date = new Date();
  date.setMonth(date.getMonth() + monthsAhead, 1 + Math.floor(Math.random() * 27));
  const bookingDate = date.toISOString().slice(0, 10);
  const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
  return { bookingDate, timeSlot };
}

async function getCurrentMonthRevenue(boToken) {
  const now = new Date();
  const res = await fetch(`${BASE}/dashboard/executive`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
    body: JSON.stringify({ month: now.getMonth() + 1, year: now.getFullYear() }),
  }).then((r) => r.json());
  return res.total_revenue ?? res.overview?.total_revenue;
}

// Same call as getCurrentMonthRevenue, but returns the per-category
// breakdown (what the Business Owner/Manager revenue charts actually
// render by category) instead of just the total, keyed by category name.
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

test.describe('Booking submit computes total_price server-side', () => {
  test('is rejected with 400 when size/type_option are missing for a grooming booking', async ({ page }) => {
    await page.goto('/');
    const token = await page.evaluate(() => localStorage.getItem('access_token'));
    const { petId } = await registerPetWithQr(token, `Price Reject Pet ${Date.now()}`);

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const res = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.success).toBe(false);
  });

  // GAP FIX: a client-sent total_price is now ignored for grooming -- this
  // proves the server computes its own number from size/type_option (not
  // the 999999 sent here) and returns it, matching the real catalog price.
  test('ignores a client-sent total_price and computes its own from size/type_option, returned on submit and on GET', async ({ page }) => {
    await page.goto('/');
    const token = await page.evaluate(() => localStorage.getItem('access_token'));
    const { petId } = await registerPetWithQr(token, `Price Accept Pet ${Date.now()}`);

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot,
        size: 'Dog Large (12.01 kg - 19kg)', type_option: 'Full Grooming', total_price: 999999,
      }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);
    expect(submitRes.total_price).toBe(940); // real catalog price, not the 999999 sent

    await expect(async () => {
      // page_size=500 -- backend caps /booking/my-bookings at 500 server-side
      // regardless of what's asked for, so this is the real max, not a guess.
      const res = await fetch(`${BASE}/booking/my-bookings?page_size=500`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const booking = res.data.find((b) => b.booking_id === submitRes.booking_id);
      expect(booking).toBeTruthy();
      expect(booking.total_price).toBe(940);
      expect(booking.amount_due_now).toBe(100);
    }).toPass({ timeout: 10000 });
  });
});

test('the real booking form submits a price-bearing booking end to end, and it shows on My Bookings and Booking Details', async ({ page }) => {
  const { token, petName } = await fillOutGroomingBookingForm(page, 'E2E Price Display Pet');
  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await submitBtn.click();

  // Ground truth: the real booking the form just submitted must carry a
  // real total_price (not null/undefined) -- confirms ServiceBookingPage's
  // computed total actually reached the backend.
  let totalPrice;
  await expect(async () => {
    const res = await fetch(`${BASE}/booking/my-bookings?page_size=500`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const booking = res.data.find((b) => b.pet_name === petName);
    expect(booking).toBeTruthy();
    expect(typeof booking.total_price).toBe('number');
    expect(booking.total_price).toBeGreaterThan(0);
    totalPrice = booking.total_price;
  }).toPass({ timeout: 10000 });

  await page.getByRole('button', { name: 'Stay Here' }).click({ timeout: 5000 }).catch(() => {});
  await page.getByRole('button', { name: 'Bookings', exact: true }).click({ timeout: 8000 });
  const card = page.locator('.booked-card', { hasText: petName });
  await expect(card).toBeVisible({ timeout: 8000 });
  await expect(card).toContainText(`₱${totalPrice.toLocaleString()}`);

  await card.getByRole('button', { name: 'View Details' }).click();
  await expect(page.getByText('Total Price')).toBeVisible({ timeout: 5000 });
  await expect(page.getByText(`₱${totalPrice.toLocaleString()}`).first()).toBeVisible();
});

test('the payment proof modal for a booking shows a fixed ₱100 reservation fee, not an editable amount field, and uploads without sending one', async ({ page }) => {
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  const petName = `Fixed Fee Pet ${Date.now()}`;
  const { petId } = await registerPetWithQr(token, petName);

  const { bookingDate, timeSlot } = randomFutureBookingSlot();
  const submitRes = await fetch(`${BASE}/booking/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
  }).then((r) => r.json());
  expect(submitRes.success).toBe(true);

  await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
  await page.reload();
  await page.waitForTimeout(2000);

  // Scoped to THIS booking's own card -- the shared Pet Owner test account
  // accumulates bookings across every run, so an unscoped page-wide locator
  // can match more than one card with the same status badge/button text.
  const card = page.locator('.booked-card', { hasText: petName });
  await card.getByRole('button', { name: 'Upload Payment Proof' }).click({ timeout: 8000 });

  // The fixed fee is shown as plain read-only text, not an input -- no
  // "Amount Paid" field should exist anywhere in this modal.
  await expect(page.getByText('₱100.00')).toBeVisible();
  await expect(page.getByText('Amount Paid')).toHaveCount(0);
  await expect(page.locator('#payment-proof-amount')).toHaveCount(0);

  const requests = [];
  page.on('request', (req) => { if (req.url().includes('/payments/proof')) requests.push(req.postData()); });

  await page.locator('#payment-proof-reference-number').fill(`FIXEDFEE-${Date.now()}`);
  const fileInput = page.locator('#payment-proof-image');
  await fileInput.setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));
  await page.waitForTimeout(500); // compressImage is async
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(card.getByText('Payment Pending Review')).toBeVisible({ timeout: 10000 });
  expect(requests.length).toBeGreaterThan(0);
  expect(requests[0]).not.toContain('"amount"');
});

test.describe('Revenue recognition', () => {
  const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

  test('a booking counts its full total_price in revenue only once it completes (check-out), not at submission or fee approval -- while a shop order still counts its full amount at payment approval', async ({ page }) => {
    // This chains a lot of real sequential work -- submit, confirm,
    // check-in, check-out, two payment-proof uploads + approvals, and
    // several revenue polls -- comfortably past Playwright's default 30s
    // per-test timeout under real network latency.
    test.setTimeout(100000);
    test.skip(!existsSync(boAuthFile) || !existsSync(fdAuthFile), 'Business Owner / Front Desk test credentials not available.');

    const boSession = JSON.parse(readFileSync(boAuthFile, 'utf-8'));
    const boToken = boSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));
    const { petId, qrString } = await registerPetWithQr(poToken, `Revenue Flow Pet ${Date.now()}`);

    const revenueBeforeBooking = await getCurrentMonthRevenue(boToken);
    const categoryBeforeBooking = await getCurrentMonthRevenueByCategory(boToken);

    const { bookingDate, timeSlot } = randomFutureBookingSlot();
    // Dog Giant + Full Grooming -- distinctive catalog price (1150), not a
    // round number another test would coincidentally produce.
    const submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Giant (25.01kg - up)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    expect(submitRes.success).toBe(true);
    // GAP FIX: total_price is server-computed now -- read the real value
    // back instead of asserting a client-picked number.
    const bookingTotal = submitRes.total_price;
    expect(bookingTotal).toBe(1150);

    // Confirm + approve the ₱100 reservation fee -- revenue must NOT move
    // yet, even though money has genuinely changed hands for the fee.
    const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    const proofRes = await fetch(`${BASE}/payments/proof`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ reference_type: 'booking', reference_id: submitRes.booking_id, reference_number: `REVCHECK-${Date.now()}`, image_base64: TINY_PNG, mime_type: 'image/png' }),
    }).then((r) => r.json());
    await fetch(`${BASE}/payments/${proofRes.proof_id}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ confirmed: true }),
    });

    const revenueAfterFeeApproval = await getCurrentMonthRevenue(boToken);
    expect(revenueAfterFeeApproval).toBe(revenueBeforeBooking);

    // Now actually complete the service: check in, then check out.
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qrString, service_request_id: serviceRequestId }),
    }).then((r) => r.json());
    expect(checkInRes.success).toBe(true);
    const kennelId = checkInRes.data.assigned_kennel.kennel_id;

    const checkOutRes = await fetch(`${BASE}/tracking/check-out`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ kennel_id: kennelId }),
    }).then((r) => r.json());
    expect(checkOutRes.success).toBe(true);

    await expect(async () => {
      const revenueAfterCheckout = await getCurrentMonthRevenue(boToken);
      // >= rather than === : tolerates other concurrent activity in this
      // shared test environment adding further revenue in the same window,
      // while still catching the real failure modes (no change at all, or
      // only the ₱100 fee counted instead of the full total).
      expect(revenueAfterCheckout).toBeGreaterThanOrEqual(revenueBeforeBooking + bookingTotal);
    }).toPass({ timeout: 15000 });

    // Not just the total -- the grooming booking's revenue must land in the
    // "grooming" slice of the breakdown chart, not lumped into "shop" or
    // left out of the breakdown entirely.
    await expect(async () => {
      const categoryAfterCheckout = await getCurrentMonthRevenueByCategory(boToken);
      expect(categoryAfterCheckout.grooming ?? 0).toBeGreaterThanOrEqual((categoryBeforeBooking.grooming ?? 0) + bookingTotal);
    }).toPass({ timeout: 10000 });

    // Side by side: a shop order's full amount still counts at payment
    // approval, completely unaffected by the booking-specific change above.
    const revenueBeforeOrder = await getCurrentMonthRevenue(boToken);
    const categoryBeforeOrder = await getCurrentMonthRevenueByCategory(boToken);
    const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
    const item = catalogRes.data.find((i) => i.stock_quantity > 0 && i.price > 0);
    await fetch(`${BASE}/shop/cart`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ item_id: item.item_id, quantity: 1 }),
    });
    // Checkout with no cart_item_ids operates on the WHOLE real cart -- on
    // this shared, long-lived test account that can include an unrelated
    // stale line left over from earlier manual QA or a prior failed run
    // (confirmed live: this exact 409 happened). Scope to just the item
    // this call added, same as the real CheckoutPage.jsx UI does.
    const cartAfterAdd = await fetch(`${BASE}/shop/cart`, { headers: { Authorization: `Bearer ${poToken}` } }).then((r) => r.json());
    const cartLine = cartAfterAdd.data.find((l) => l.item_id === item.item_id);
    const orderRes = await fetch(`${BASE}/shop/checkout`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ delivery_method: 'pickup', confirmed: true, cart_item_ids: [cartLine.cart_item_id] }),
    }).then((r) => r.json());
    expect(orderRes.success).toBe(true);

    const revenueAfterOrderPlaced = await getCurrentMonthRevenue(boToken);
    expect(revenueAfterOrderPlaced).toBe(revenueBeforeOrder); // not yet, same as a booking's submission

    const orderProofRes = await fetch(`${BASE}/payments/proof`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ reference_type: 'order', reference_id: orderRes.order_id, reference_number: `REVCHECK-ORDER-${Date.now()}`, image_base64: TINY_PNG, mime_type: 'image/png' }),
    }).then((r) => r.json());
    await fetch(`${BASE}/payments/${orderProofRes.proof_id}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ confirmed: true }),
    });

    await expect(async () => {
      const revenueAfterOrderApproval = await getCurrentMonthRevenue(boToken);
      expect(revenueAfterOrderApproval).toBeGreaterThanOrEqual(revenueBeforeOrder + orderRes.total);
    }).toPass({ timeout: 10000 });

    // Same category check for the order side -- must land in "shop", not
    // bleed into "grooming" (the category this exact test already moved
    // moments ago) or any other category.
    await expect(async () => {
      const categoryAfterOrder = await getCurrentMonthRevenueByCategory(boToken);
      expect(categoryAfterOrder.shop ?? 0).toBeGreaterThanOrEqual((categoryBeforeOrder.shop ?? 0) + orderRes.total);
    }).toPass({ timeout: 10000 });
  });
});
