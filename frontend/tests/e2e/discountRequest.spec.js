// Discount request/review was fully built (Front Desk's "Request Discount"
// modal on Client Bookings, Business Owner's "Discount Requests" approval
// queue) but entirely local-only (discountRequestStore) -- a request made
// by Front Desk never reached the real backend, and the Business Owner's
// queue only ever showed other locally-faked demo rows, never anything
// Front Desk actually submitted. Real PATCH .../discount/request (Front
// Desk) and .../discount/review (Business Owner) are now wired in, reading
// the discount fields directly off the real booking record (no separate
// list endpoint) instead of a local store.
//
// GAP FIX: the old form also had a manually-typed "Booking Total" amount
// field -- the real backend resolves the discount amount server-side from
// the booking's own total_price and never asks for it, so that field was
// removed instead of being wired to something it was never meant to send.
//
// This test proves the real cross-view loop: Front Desk requests a
// discount through the real UI -> a separate Business Owner session's
// Approvals queue shows it and approves it through the real UI -> a fresh
// Front Desk session's Client Bookings shows the real "Discount approved"
// badge with the correct percent.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('Front Desk requests a discount through the real UI; a separate Business Owner session approves it, and Front Desk\'s own view reflects the real result', async ({ browser }) => {
  // Front Desk's own booking list refetches thousands of real rows with no
  // server-side date filter on every tab switch (documented, pre-existing
  // slowness) -- this test switches tabs/sessions several times.
  test.setTimeout(240000);
  test.skip(!fs.existsSync(petOwnerAuthFile) || !fs.existsSync(fdAuthFile) || !fs.existsSync(boAuthFile), 'Pet Owner / Front Desk / Business Owner test credentials not available.');

  const poToken = readToken(petOwnerAuthFile);
  const fdToken = readToken(fdAuthFile);

  // ── Setup (not under test): a real pet, a real confirmed booking with a
  //    known (server-computed) total_price so the discount amount is predictable ──
  const petName = `Discount Test Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 560 + attempt);
    const bookingDate = d.toISOString().slice(0, 10);
    const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      // GAP FIX: total_price is server-computed now from size/type_option.
      // 'Dog Small' + 'Full Grooming' resolves to a real catalog price of
      // 600 -- picked because 15% of it (90) is a clean integer, same as
      // the old hardcoded 1000 was.
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Small (7kg & Below)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(submitRes.success).toBe(true);

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);

  const reasonText = `E2E discount reason ${Date.now()}`;

  // ── The real feature under test: request through the real UI ──
  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: /^Client Bookings/ }).click({ timeout: 20000 });
    await fdPage.waitForTimeout(1500);
    // Thousands of real bookings exist (documented, no server-side date
    // filter) -- the default 10-per-page view won't show a freshly
    // created one, so search for it by name first.
    await fdPage.getByPlaceholder('Search').fill(petName);
    await fdPage.waitForTimeout(500);

    // Same documented Front Desk list-settle-time pattern as the waits
    // bumped elsewhere in this file -- real data volume has grown further
    // since 40s was last set, so widened again.
    const row = fdPage.locator('tr', { hasText: petName });
    await expect(row).toBeVisible({ timeout: 60000 });
    await row.getByRole('button', { name: 'Request Discount' }).click({ timeout: 10000 });

    const modal = fdPage.locator('.client-bookings__modal-card');
    await expect(modal).toBeVisible({ timeout: 10000 });
    await modal.locator('input[type="number"]').fill('15');
    await modal.locator('textarea').fill(reasonText);
    await modal.getByRole('button', { name: 'Send for Approval' }).click({ timeout: 10000 });
    await expect(modal).toHaveCount(0, { timeout: 10000 });

    // Ground truth: the real booking's discount fields actually changed --
    // 15% of 600 is a clean 90, confirming the server (not the FE) did
    // the math.
    await expect(async () => {
      // The backend caps page_size at 500 regardless of what's requested
      // (confirmed live: ~3,900 real bookings now exist across 8 pages) --
      // same pagination-walk already used by this app's own
      // listAllBookings(), so a freshly created booking isn't missed just
      // because it didn't land on page 1.
      let page = 1;
      let booking;
      for (let i = 0; i < 20 && !booking; i += 1) {
        const list = await fetch(`${BASE}/booking/manage/list?page=${page}&page_size=500`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
        booking = (list.bookings || []).find((b) => b.booking_id === bookingId);
        const totalPages = list.pagination?.total_pages || 1;
        if (page >= totalPages) break;
        page += 1;
      }
      expect(booking).toBeTruthy();
      expect(booking.discount_status).toBe('pending');
      expect(booking.discount_percent).toBe(15);
      expect(booking.discount_amount).toBe(90);
    }).toPass({ timeout: 15000 });

    // The row now shows a real "Discount pending" badge with the right %.
    await expect(fdPage.locator('tr', { hasText: petName })).toContainText('Discount pending · 15%');
  } finally {
    await fdContext.close();
  }

  // ── Cross-view: a separate Business Owner session sees and approves it ──
  const boContext = await browser.newContext({ storageState: boAuthFile });
  const boPage = await boContext.newPage();
  const approveNote = `E2E approval note ${Date.now()}`;
  try {
    await boPage.goto('/');
    await boPage.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
    await boPage.reload();
    await boPage.getByRole('button', { name: 'Approvals', exact: true }).click({ timeout: 20000 });
    await boPage.waitForTimeout(1000);
    await boPage.getByRole('button', { name: /Discount Requests/ }).click({ timeout: 10000 });
    await boPage.waitForTimeout(1500);

    // This view's own useClientBookings() walks every page of the real
    // booking list on mount (documented, pre-existing slowness -- now ~3,900
    // real bookings across 8 pages), so 20s is no longer enough headroom.
    const item = boPage.locator('.approvals__item', { hasText: petName });
    await expect(item).toBeVisible({ timeout: 60000 });
    await expect(item).toContainText(reasonText);
    await item.locator('input').fill(approveNote);
    await item.getByRole('button', { name: 'Approve' }).click({ timeout: 10000 });
    // Same growing-dataset refetch slowness as the other waits bumped in
    // this file -- the list refetch after approving needs more headroom now.
    await expect(item.getByRole('button', { name: 'Approve' })).toHaveCount(0, { timeout: 40000 });
  } finally {
    await boContext.close();
  }

  // Ground truth: approved, with the real discounted_total (600 - 90 = 510).
  await expect(async () => {
    // Same page_size cap as the ground-truth check above -- walk every page.
    let page = 1;
    let booking;
    for (let i = 0; i < 20 && !booking; i += 1) {
      const list = await fetch(`${BASE}/booking/manage/list?page=${page}&page_size=500`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      booking = (list.bookings || []).find((b) => b.booking_id === bookingId);
      const totalPages = list.pagination?.total_pages || 1;
      if (page >= totalPages) break;
      page += 1;
    }
    expect(booking).toBeTruthy();
    expect(booking.discount_status).toBe('approved');
    expect(booking.discounted_total).toBe(510);
    expect(booking.discount_decision_note).toBe(approveNote);
  }).toPass({ timeout: 10000 });

  // ── Cross-view back: a fresh Front Desk session reflects the real result ──
  const fdContext2 = await browser.newContext({ storageState: fdAuthFile });
  const fdPage2 = await fdContext2.newPage();
  try {
    await fdPage2.goto('/');
    await fdPage2.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage2.reload();
    await fdPage2.getByRole('button', { name: /^Client Bookings/ }).click({ timeout: 20000 });
    await fdPage2.waitForTimeout(1500);
    await fdPage2.getByPlaceholder('Search').fill(petName);
    await fdPage2.waitForTimeout(500);
    // Matches the documented Front Desk list-settle-time pattern used
    // elsewhere in this suite for the same growing real dataset.
    await expect(fdPage2.locator('tr', { hasText: petName })).toContainText('Discount approved · 15%', { timeout: 40000 });
  } finally {
    await fdContext2.close();
  }
});
