// GAP FIX: useClientBookings.js (shared by FrontdeskView's and ManagerView's/
// BO's own Client Bookings tables) never listened for PAWBOT_DATA_CHANGED_EVENT
// -- a chat-confirmed booking left an already-open Client Bookings table
// reading its own stale fetch from mount, same bug class as the SOP Checklist
// one, just affecting a hook shared across two separate staff views.
//
// The real agent isn't driven here (see pawbotDataRefresh.spec.js's header
// for why) -- POST http://localhost:8000/chat/stream (the widget's real
// chat endpoint as of the /chat/stream migration -- see
// helpers/mockChatStream.js) is mocked to return a plain completed turn.
// The booking confirmation itself is a real PATCH against the real backend.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fulfillChatStreamResult } from './helpers/mockChatStream.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('a booking confirmed outside the normal UI flow shows up on an already-open Client Bookings table once a chat turn completes, with no manual reload', async ({ browser }) => {
  test.setTimeout(240000);
  const poAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
  test.skip(!fs.existsSync(poAuthFile) || !fs.existsSync(fdAuthFile), 'Pet Owner / Front Desk test credentials not available.');

  const poToken = readToken(poAuthFile);
  const fdToken = readToken(fdAuthFile);

  const petName = `E2E CB Refresh Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  const hours = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
  let bookingRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 600 + attempt);
    const bookingDate = d.toISOString().slice(0, 10);
    const time = hours[Math.floor(Math.random() * hours.length)];
    bookingRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: bookingDate, time_slot: time, size: 'Dog Small (7kg & Below)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    if (bookingRes.success) bookingId = bookingRes.booking_id;
  }
  expect(bookingRes.success).toBe(true);

  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  await fdPage.goto('/');
  await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await fdPage.reload();
  await fdPage.getByRole('button', { name: /^Client Bookings/ }).click({ timeout: 20000 });
  // Thousands of real bookings exist (documented, no server-side date
  // filter) -- give the full once-only fetch time to land before searching,
  // same pattern as discountRequest.spec.js.
  await fdPage.waitForTimeout(1500);
  await fdPage.getByPlaceholder('Search').fill(petName);
  await fdPage.waitForTimeout(500);

  const row = fdPage.locator('tr', { hasText: petName }).first();
  await expect(row).toBeVisible({ timeout: 120000 });
  await expect(row).toContainText('Pending');

  // The real mutation, through the real backend, happening "elsewhere" --
  // exactly as if the chat agent's own confirm_booking tool call had run.
  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);

  // Still shows Pending -- this table has no polling of its own.
  await expect(row).toContainText('Pending');

  await fdPage.route('http://localhost:8000/chat/stream', async (route) => {
    await fulfillChatStreamResult(route, { status: 'complete', reply: 'All set!' });
  });
  await fdPage.locator('.pawbot-fab').click();
  await fdPage.locator('.pawbot-input').fill('confirm that booking');
  await fdPage.locator('.pawbot-send').click();
  await expect(fdPage.locator('.pawbot-message-row-bot', { hasText: 'All set!' })).toBeVisible({ timeout: 10000 });

  // The actual thing under test: no reload, no navigation -- the real
  // confirmation made outside this table's own lifecycle now shows on it.
  // This table's own refetch paginates through thousands of real bookings
  // with no server-side filter; allow time for the complete list to land.
  await expect(row).toContainText('Confirmed', { timeout: 60000 });
  await fdContext.close();
});
