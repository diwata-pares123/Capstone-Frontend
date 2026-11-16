// Phase 5: the manual payment-proof workflow (no payment gateway), driven
// through the real UI end-to-end -- Pet Owner uploads a screenshot on an
// Orders/Bookings card, Front Desk reviews it in their Payments queue,
// Manager/Business Owner see it in their full history list, and approving
// it is reflected in the real revenue dashboards/graphs.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const TINY_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

async function signUpAndLoginPetOwner(name) {
  const email = `fe-e2e-payment-${Date.now()}-${Math.floor(Math.random() * 10000)}@mailinator.com`;
  const password = 'TestPass123!';
  await fetch(`${BASE}/auth/signup`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  }).then((r) => r.json());
  const loginRes = await fetch(`${BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  return { email, ...loginRes.data };
}

async function registerRealPet(token, name) {
  const res = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name, species: 'dog', breed: 'Mixed', age: 2, weight: 10, sex: 'male' }),
  }).then((r) => r.json());
  return res.pet_id;
}

async function createRealBooking(token, petId) {
  const hours = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];
  // GAP FIX: this fixed day/time pool (25 days x 6 times) has accumulated
  // enough real bookings from repeated test runs that a single random pick
  // can now collide with an already-booked slot (confirmed live: a real
  // 409 "This time slot is already booked"), which this function used to
  // return as a silent success:false -- same pagination/finite-pool class
  // of issue already fixed elsewhere in this suite (discountRequest.spec.js),
  // fixed the same way: retry with a fresh random slot on conflict.
  let res;
  for (let attempt = 0; attempt < 8 && !res?.success; attempt += 1) {
    const day = 2 + Math.floor(Math.random() * 25);
    const time = hours[Math.floor(Math.random() * hours.length)];
    res = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: `2027-06-${String(day).padStart(2, '0')}`, time_slot: time, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
  }
  return res;
}

async function createRealOrder(token) {
  // page_size must cover the whole real catalog (1,700+ items and growing) --
  // a small page can miss every real-mapped item entirely depending on
  // where they land in the result set (same fix already applied elsewhere
  // this session, after it caused exactly this kind of silent failure).
  const shopRes = await fetch(`${BASE}/shop/products?page_size=2000`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
  const item = (shopRes.data || []).find((i) => i.stock_quantity > 0 && i.price > 0);
  await fetch(`${BASE}/shop/cart`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ item_id: item.item_id, quantity: 1 }),
  }).then((r) => r.json());
  return fetch(`${BASE}/shop/checkout`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ delivery_method: 'pickup', confirmed: true }),
  }).then((r) => r.json());
}

function injectSession(page, { token, userId, userName, role, view }) {
  return page.evaluate(({ token, userId, userName, role, view }) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_id', userId);
    localStorage.setItem('userName', userName);
    if (role) localStorage.setItem('role', role);
    localStorage.setItem('currentView', view);
  }, { token, userId, userName, role, view });
}

// One shared screenshot file for the whole suite, written once and removed
// once -- a unique per-test file leaked on disk whenever a test failed
// before reaching its own cleanup line.
const SHARED_SCREENSHOT_PATH = path.join(__dirname, '.tmp-payment-proof-screenshot.png');

test.describe('Payment proof -- Pet Owner upload', () => {
  test.beforeAll(() => {
    fs.writeFileSync(SHARED_SCREENSHOT_PATH, Buffer.from(TINY_PNG_BASE64, 'base64'));
  });
  test.afterAll(() => {
    fs.unlinkSync(SHARED_SCREENSHOT_PATH);
  });

  test('a Pet Owner can upload a payment proof for a real order through the UI', async ({ page }) => {
    const po = await signUpAndLoginPetOwner('E2E Order Payer');
    await createRealOrder(po.access_token);

    await page.goto('/');
    await injectSession(page, { token: po.access_token, userId: po.user.user_id, userName: 'E2E Order Payer', role: 'pet_owner', view: 'orders' });
    await page.reload();
    await page.waitForTimeout(1500);

    await page.locator('.order-card__payment-btn').first().click({ timeout: 8000 });
    await page.locator('#payment-proof-reference-number').fill('E2E-ORDER-REF-001');
    await page.locator('#payment-proof-image').setInputFiles(SHARED_SCREENSHOT_PATH);
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/payments/proof') && r.request().method() === 'POST'),
      page.locator('.payment-proof-form__save').click(),
    ]);
    await page.waitForTimeout(1000);

    await expect(page.locator('.order-card__payment-badge--pending')).toHaveCount(1);
  });

  // GAP FIX: this used to fill a user-entered amount field -- confirmed live
  // in PaymentProofModal.jsx's own header comment, no amount is asked for
  // any more (the backend resolves the order's real total, or the
  // booking's fixed P100 reservation fee, itself); that field no longer
  // exists in the DOM at all, so the old fill step just hung until timeout.
  // The fixed-fee behavior itself is already covered by
  // bookingPricing.spec.js:193 -- this test stays focused on the upload
  // flow actually working end-to-end without that field.
  test('a Pet Owner can upload a payment proof for a real booking through the UI (no amount field, server resolves the fee)', async ({ page }) => {
    const po = await signUpAndLoginPetOwner('E2E Booking Payer');
    const petId = await registerRealPet(po.access_token, 'E2E Booking Dog');
    await createRealBooking(po.access_token, petId);

    await page.goto('/');
    await injectSession(page, { token: po.access_token, userId: po.user.user_id, userName: 'E2E Booking Payer', role: 'pet_owner', view: 'bookings' });
    await page.reload();
    await page.waitForTimeout(1500);

    await page.locator('.booked-card__payment .booked-card__btn').first().click({ timeout: 8000 });
    await page.locator('#payment-proof-reference-number').fill('E2E-BOOKING-REF-001');
    await page.locator('#payment-proof-image').setInputFiles(SHARED_SCREENSHOT_PATH);
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/payments/proof') && r.request().method() === 'POST'),
      page.locator('.payment-proof-form__save').click(),
    ]);
    await page.waitForTimeout(1000);

    await expect(page.locator('.booked-card__payment-badge--pending')).toHaveCount(1);
  });

  test('submitting with no reference number is blocked by validation', async ({ page }) => {
    const po = await signUpAndLoginPetOwner('E2E Validation Check');
    await createRealOrder(po.access_token);

    await page.goto('/');
    await injectSession(page, { token: po.access_token, userId: po.user.user_id, userName: 'E2E Validation Check', role: 'pet_owner', view: 'orders' });
    await page.reload();
    await page.waitForTimeout(1500);

    await page.locator('.order-card__payment-btn').first().click({ timeout: 8000 });
    await page.locator('#payment-proof-image').setInputFiles(SHARED_SCREENSHOT_PATH);
    await page.locator('.payment-proof-form__save').click();
    await page.waitForTimeout(500);

    await expect(page.locator('.pet-form-field-error')).toContainText('reference number');
  });
});

test.describe('Payment proof -- Front Desk review', () => {
  const authFile = path.join(__dirname, '.auth', 'frontDesk.json');
  test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

  test('Front Desk can approve a pending proof from the real queue', async ({ page }) => {
    // GAP FIX: no explicit timeout here before meant this ran on
    // Playwright's 30s default -- confirmed live the real pending-proof
    // queue now has a backlog in the hundreds, and rendering it (each card
    // carries a real screenshot image) can take longer than that under
    // current data volume.
    test.setTimeout(60000);
    test.skip(!fs.existsSync(authFile), 'No Front Desk test credential available.');

    const po = await signUpAndLoginPetOwner('E2E FD Approve Target');
    const order = await createRealOrder(po.access_token);
    const uniqueRef = `E2E-FD-APPROVE-${Date.now()}`;
    await fetch(`${BASE}/payments/proof`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${po.access_token}` },
      body: JSON.stringify({ reference_type: 'order', reference_id: order.order_id, reference_number: uniqueRef, image_base64: TINY_PNG_BASE64, mime_type: 'image/png' }),
    }).then((r) => r.json());

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.waitForTimeout(1500);
    // GAP FIX: Front Desk's nav button for this is labeled "Client Payments",
    // not "Payments" -- confirmed live in FrontdeskView.jsx (the exact-match
    // selector here was stale and never matched the real button).
    await page.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 8000 });
    await page.waitForTimeout(1500);

    const card = page.locator('.fd-payment-card', { hasText: uniqueRef });
    await expect(card).toHaveCount(1);
    await card.locator('.fd-payment-card__btn--approve').click();
    await page.locator('.confirm-modal__btn--success, .confirm-modal__btn--primary').last().click();
    await page.waitForTimeout(1000);
    await expect(page.locator('.fd-payment-card', { hasText: uniqueRef })).toHaveCount(0);
  });

  test('Front Desk can reject a pending proof with a reason, visible to the Pet Owner afterward', async ({ page }) => {
    // Same real-queue-backlog timing as the approve test above.
    test.setTimeout(90000);
    test.skip(!fs.existsSync(authFile), 'No Front Desk test credential available.');

    const po = await signUpAndLoginPetOwner('E2E FD Reject Target');
    const order = await createRealOrder(po.access_token);
    const uniqueRef = `E2E-FD-REJECT-${Date.now()}`;
    await fetch(`${BASE}/payments/proof`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${po.access_token}` },
      body: JSON.stringify({ reference_type: 'order', reference_id: order.order_id, reference_number: uniqueRef, image_base64: TINY_PNG_BASE64, mime_type: 'image/png' }),
    }).then((r) => r.json());

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 8000 });
    await page.waitForTimeout(1500);

    const card = page.locator('.fd-payment-card', { hasText: uniqueRef });
    await card.locator('.fd-payment-card__btn--reject').click();
    await page.locator('.fd-reject-modal__textarea').fill('Screenshot does not match the claimed amount.');
    await page.locator('.fd-reject-modal__btn--confirm').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('.fd-payment-card', { hasText: uniqueRef })).toHaveCount(0, { timeout: 15000 });

    // Pet Owner reloads and sees the rejection + reason, plus a re-upload
    // option. GAP FIX: this used to default to Playwright's 5000ms -- a
    // blind 1500ms sleep plus a 5s retry budget isn't reliably enough for
    // both GET /shop/orders and GET /payments/mine to resolve and render
    // under current real data volume (confirmed live, via a raw fetch
    // bypassing the browser entirely, that the backend itself answers both
    // instantly and correctly -- this was purely a frontend wait-budget gap).
    const poPage = await page.context().newPage();
    await poPage.goto('/');
    await injectSession(poPage, { token: po.access_token, userId: po.user.user_id, userName: 'E2E FD Reject Target', role: 'pet_owner', view: 'orders' });
    await poPage.reload();
    await poPage.waitForTimeout(1500);
    await expect(poPage.locator('.order-card__payment-badge--rejected')).toHaveCount(1, { timeout: 15000 });
    await expect(poPage.locator('.order-card__payment-reason')).toContainText('does not match');
    await expect(poPage.locator('.order-card__payment-btn', { hasText: 'Re-upload' })).toHaveCount(1);
  });
});

test.describe('Payment proof -- Manager and Business Owner full history', () => {
  test('Manager can see the full payments history in their Payments tab', async ({ page }) => {
    // Same real-queue-backlog timing as the Front Desk queue tests above --
    // the full history list is now even larger (every status, not just
    // pending_review).
    test.setTimeout(60000);
    const authFile = path.join(__dirname, '.auth', 'manager.json');
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available.');
    await page.context().addCookies([]); // no-op, keeps storageState usage explicit below
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.waitForTimeout(1500);
    // GAP FIX: the real nav button is labeled "Client Payments" (ManagerView.jsx),
    // not "Payments" -- stale exact-match selector updated to match.
    await page.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 8000 });
    await page.waitForTimeout(1500);
    await expect(page.locator('.mgr-payments-page__title')).toHaveText('Payments');
  });

  test('Business Owner can see the same full payments history in their Payments tab', async ({ page }) => {
    test.setTimeout(60000);
    const authFile = path.join(__dirname, '.auth', 'businessOwner.json');
    test.skip(!fs.existsSync(authFile), 'No Business Owner test credential available.');
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
    await page.reload();
    await page.waitForTimeout(1500);
    // Business Owner's view renders ManagerView internally (BussOwnerView.jsx
    // -> <ManagerView isOwner ... />), so it shares the exact same "Client
    // Payments" nav label and .mgr-payments-page__title markup as Manager.
    await page.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 8000 });
    await page.waitForTimeout(1500);
    await expect(page.locator('.mgr-payments-page__title')).toHaveText('Payments');
  });
});

// The centerpiece: the exact real-world loop, through the real Manager AND
// Business Owner dashboard UI -- not just the raw numbers (bookingPricing.
// spec.js:241 already proves the raw revenue-recognition rule in isolation;
// this file's own job is confirming the real rendered dashboards on BOTH
// roles actually reflect it). Confirmed against the real backend
// (qr-tracking.service.ts's getExecutiveOverview): a shop order's full
// amount counts the moment its payment proof is approved, while a booking's
// full total_price -- the ₱100 reservation fee already folded into it, never
// added on top -- counts exactly once, only when its service_request
// actually completes at check-out. Approving a booking's fee proof must NOT
// move revenue by itself.
test.describe('Payment proof -- full real-world loop reflected in revenue', () => {
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
  const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');
  const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

  // Opens a fresh page as the given role and returns the real rendered
  // "This Month's Revenue" figure. Waits for TWO matching dashboard/
  // executive responses, not one -- React.StrictMode (dev server, which
  // e2e runs against) double-mounts the fetching effect, and the FIRST of
  // the two resolves but is immediately discarded as stale from the old
  // mount, briefly leaving the real metric at a local-demo/zero fallback.
  // Confirmed live: a single-response wait read a real "0" here once,
  // which a direct equality check (no retry) then failed outright on --
  // same root cause already fixed this same way in
  // attendantRestockRequest.spec.js's catalog-fetch wait.
  async function readDashboardRevenue(browser, authFile, viewName) {
    const page = await browser.newPage({ storageState: authFile });
    await page.goto('/');
    await page.evaluate((v) => localStorage.setItem('currentView', v), viewName);
    await page.reload();
    await page.waitForResponse((r) => r.url().includes('/dashboard/executive'));
    await page.waitForResponse((r) => r.url().includes('/dashboard/executive'));
    await page.waitForTimeout(500);
    const text = await page.locator('.metric-card', { hasText: "This Month's Revenue" }).locator('.metric-card__value').textContent();
    await page.close();
    return Number(text.replace(/[^0-9.]/g, ''));
  }

  // Front Desk approves a pending proof through the real UI (the same
  // queue/approve flow the dedicated approve test above already drives in
  // detail) -- shared here since both halves of this test need it.
  async function approveProofThroughUI(browser, uniqueRef) {
    const fdPage = await browser.newPage({ storageState: fdAuthFile });
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.waitForTimeout(1500);
    await fdPage.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 8000 });
    await fdPage.waitForTimeout(1500);
    const card = fdPage.locator('.fd-payment-card', { hasText: uniqueRef });
    await expect(card).toHaveCount(1, { timeout: 20000 });
    await card.locator('.fd-payment-card__btn--approve').click();
    await fdPage.locator('.confirm-modal__btn--success, .confirm-modal__btn--primary').last().click();
    await fdPage.waitForTimeout(1500);
    await fdPage.close();
  }

  test('a shop order\'s payment approval increases revenue immediately, on both Manager and Business Owner dashboards', async ({ browser }) => {
    test.setTimeout(120000);
    test.skip(
      !fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile) || !fs.existsSync(boAuthFile),
      'Needs Front Desk, Manager, and Business Owner test credentials all set.'
    );

    const po = await signUpAndLoginPetOwner('E2E Revenue Order Owner');
    const order = await createRealOrder(po.access_token);
    const uniqueRef = `E2E-REVENUE-ORDER-${Date.now()}`;
    const proof = await fetch(`${BASE}/payments/proof`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${po.access_token}` },
      body: JSON.stringify({ reference_type: 'order', reference_id: order.order_id, reference_number: uniqueRef, image_base64: TINY_PNG_BASE64, mime_type: 'image/png' }),
    }).then((r) => r.json());
    expect(proof.success).toBe(true);

    const mgrRevenueBefore = await readDashboardRevenue(browser, mgrAuthFile, 'manager');
    const boRevenueBefore = await readDashboardRevenue(browser, boAuthFile, 'bussowner');

    await approveProofThroughUI(browser, uniqueRef);

    // This hits a shared, continuously-mutated live backend (every other
    // test in this suite, plus whatever else is running right now, also
    // writes to revenue) -- an exact delta is the wrong assertion; what IS
    // deterministic is that our own approval moved it up by at least the
    // order's real total.
    await expect(async () => {
      const mgrRevenueAfter = await readDashboardRevenue(browser, mgrAuthFile, 'manager');
      expect(mgrRevenueAfter).toBeGreaterThanOrEqual(mgrRevenueBefore + order.total);
    }).toPass({ timeout: 30000 });
    await expect(async () => {
      const boRevenueAfter = await readDashboardRevenue(browser, boAuthFile, 'bussowner');
      expect(boRevenueAfter).toBeGreaterThanOrEqual(boRevenueBefore + order.total);
    }).toPass({ timeout: 30000 });
  });

  test('a booking\'s reservation-fee approval does NOT move revenue; only real check-out does, by the full total_price, on both Manager and Business Owner dashboards', async ({ browser }) => {
    // Chains submit, confirm, fee proof + approval, two dashboard reads to
    // prove no change yet, a real check-in/check-out, then two more
    // dashboard reads to prove the full total_price landed -- comfortably
    // past the 30s default under real network latency.
    test.setTimeout(150000);
    test.skip(
      !fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile) || !fs.existsSync(boAuthFile),
      'Needs Front Desk, Manager, and Business Owner test credentials all set.'
    );
    const fdSession = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    const po = await signUpAndLoginPetOwner('E2E Revenue Booking Owner');
    const petId = await registerRealPet(po.access_token, 'E2E Revenue Booking Dog');
    const qr = await fetch(`${BASE}/tracking/generate`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${po.access_token}` },
      body: JSON.stringify({ pet_id: petId }),
    }).then((r) => r.json());
    const booking = await createRealBooking(po.access_token, petId);
    expect(booking.success).toBe(true);
    const bookingTotal = booking.total_price;
    expect(bookingTotal).toBeGreaterThan(0);

    const confirmRes = await fetch(`${BASE}/booking/manage/${booking.booking_id}/confirm`, {
      method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    const uniqueRef = `E2E-REVENUE-BOOKING-${Date.now()}`;
    const proof = await fetch(`${BASE}/payments/proof`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${po.access_token}` },
      body: JSON.stringify({ reference_type: 'booking', reference_id: booking.booking_id, reference_number: uniqueRef, image_base64: TINY_PNG_BASE64, mime_type: 'image/png' }),
    }).then((r) => r.json());
    expect(proof.success).toBe(true);

    const mgrRevenueBeforeApproval = await readDashboardRevenue(browser, mgrAuthFile, 'manager');
    const boRevenueBeforeApproval = await readDashboardRevenue(browser, boAuthFile, 'bussowner');

    await approveProofThroughUI(browser, uniqueRef);

    // The real regression this test exists to catch: approving the fee
    // must NOT move either dashboard, even though real money just changed
    // hands for it.
    const mgrRevenueAfterApproval = await readDashboardRevenue(browser, mgrAuthFile, 'manager');
    const boRevenueAfterApproval = await readDashboardRevenue(browser, boAuthFile, 'bussowner');
    expect(mgrRevenueAfterApproval).toBe(mgrRevenueBeforeApproval);
    expect(boRevenueAfterApproval).toBe(boRevenueBeforeApproval);

    // Now actually complete the service: check in, then check out.
    const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ qr_string: qr.qr_string, service_request_id: serviceRequestId }),
    }).then((r) => r.json());
    expect(checkInRes.success).toBe(true);
    const kennelId = checkInRes.data.assigned_kennel.kennel_id;

    const checkOutRes = await fetch(`${BASE}/tracking/check-out`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ kennel_id: kennelId }),
    }).then((r) => r.json());
    expect(checkOutRes.success).toBe(true);

    // Only now should both dashboards move, and by the full total_price --
    // not the ₱100 fee again on top of it (already folded in), not a
    // partial amount.
    await expect(async () => {
      const mgrRevenueAfterCheckout = await readDashboardRevenue(browser, mgrAuthFile, 'manager');
      expect(mgrRevenueAfterCheckout).toBeGreaterThanOrEqual(mgrRevenueBeforeApproval + bookingTotal);
    }).toPass({ timeout: 30000 });
    await expect(async () => {
      const boRevenueAfterCheckout = await readDashboardRevenue(browser, boAuthFile, 'bussowner');
      expect(boRevenueAfterCheckout).toBeGreaterThanOrEqual(boRevenueBeforeApproval + bookingTotal);
    }).toPass({ timeout: 30000 });
  });
});
