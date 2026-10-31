// The notification bell (Front Desk/Attendant/Groomer sidebar, Pet Owner
// navbar) only ever read a local, per-browser store -- a notification
// generated on one device was invisible on any other device/session for
// the same account. The real GET /notifications endpoint already exists
// and resolves "whose notifications are these" server-side from the token
// (confirmed live: it already auto-generates real notifications for
// actions that go through other real endpoints, e.g. discount approval,
// waiver rejection -- nothing new had to be built on that side). This test
// doesn't replace the local store (still the only source for genuinely
// local-only features, e.g. food-supply alerts), it merges the real one in.
//
// This test proves the real loop: an action that genuinely happened on the
// backend (a discount getting approved) produces a real notification that
// a completely fresh Front Desk browser session can see in the bell, and
// clicking it marks it read through the real PATCH /notifications/read --
// not just locally, verified directly against the backend afterward.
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

test('a real backend-generated notification (discount approved) shows up in a fresh Front Desk session\'s bell, and clicking it marks it read on the backend', async ({ browser }) => {
  test.setTimeout(120000);
  test.skip(!fs.existsSync(petOwnerAuthFile) || !fs.existsSync(fdAuthFile) || !fs.existsSync(boAuthFile), 'Pet Owner / Front Desk / Business Owner test credentials not available.');

  const poToken = readToken(petOwnerAuthFile);
  const fdToken = readToken(fdAuthFile);
  const boToken = readToken(boAuthFile);

  // ── Setup (not under test, already proven through the real UI in the
  //    discount request/review test): a real approved discount, which the
  //    backend turns into a real notification for the 'frontdesk' audience. ──
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: `Notif Test Pet ${Date.now()}`, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 600 + attempt);
    const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: d.toISOString().slice(0, 10), time_slot: timeSlot, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(submitRes.success).toBe(true);

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);

  const reqRes = await fetch(`${BASE}/booking/manage/${bookingId}/discount/request`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
    body: JSON.stringify({ percent: 10, reason: 'notification bell test' }),
  }).then((r) => r.json());
  expect(reqRes.success).toBe(true);

  const reviewRes = await fetch(`${BASE}/booking/manage/${bookingId}/discount/review`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
    body: JSON.stringify({ confirmed: true, decision: 'approved', note: 'approved for notif test' }),
  }).then((r) => r.json());
  expect(reviewRes.success).toBe(true);

  // Ground truth: the backend really did create a real, unread notification
  // for this exact booking.
  let notificationId;
  await expect(async () => {
    const list = await fetch(`${BASE}/notifications`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    const match = list.data.find((n) => n.body?.includes(bookingId));
    expect(match).toBeTruthy();
    expect(match.read).toBe(false);
    notificationId = match.notification_id;
  }).toPass({ timeout: 10000 });

  // ── The real feature under test: a completely fresh Front Desk browser
  //    session sees it in the bell, and clicking it marks it read. ──
  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.waitForTimeout(1000);

    await fdPage.getByLabel(/^Notifications/).click({ timeout: 15000 });
    const item = fdPage.locator('.notif-bell__item', { hasText: bookingId });
    await expect(item).toBeVisible({ timeout: 10000 });
    await expect(item).toHaveClass(/notif-bell__item--unread/);
    await item.click();

    await expect(async () => {
      const list = await fetch(`${BASE}/notifications`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = list.data.find((n) => n.notification_id === notificationId);
      expect(match.read).toBe(true);
    }).toPass({ timeout: 10000 });
  } finally {
    await fdContext.close();
  }
});
