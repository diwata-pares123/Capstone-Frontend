// GAP FIX found while auditing PawBotWidget.jsx against every other screen
// that reads data a chat action can mutate: a booking made through chat
// (the agent confirms success with a real booking_id, price, and payment
// deadline -- the backend genuinely has it the instant the bot replies)
// still left an already-open Bookings page reading its own stale fetch
// from mount, showing nothing new until a manual reload. Root cause was
// purely client-side: PawBotWidget had no way to tell any other open
// screen "something you're displaying just changed" -- it received no
// refetch callback at all from App.jsx.
//
// Fix: PawBotWidget now dispatches PAWBOT_DATA_CHANGED_EVENT (a window
// CustomEvent, same pattern already used in the other direction by
// OPEN_PAWBOT_EVENT) whenever a chat turn completes without pausing on an
// interrupt, and App.jsx listens once and refetches bookings/orders/
// payment-proofs. This proves the real end-to-end behavior: a booking
// created outside the normal UI flow becomes visible on an already-open
// Bookings page purely because a chat turn completed next to it -- no
// reload, no navigation away and back.
//
// The real Capstone-AI agent isn't driven here (no deterministic way to
// make an LLM create a specific booking on command) -- POST
// http://localhost:8000/chat/stream (the widget's real chat endpoint as of
// the /chat/stream migration -- see helpers/mockChatStream.js) is mocked
// to return a plain completed turn, exactly like the agent would for any
// ordinary exchange once its own tool call already succeeded. Everything
// this test actually verifies -- the real booking's existence, the real
// event wiring, the real refetch, the real re-render -- is genuine; only
// the agent's own reasoning step is stubbed out, same justification as
// pawbotPaymentProof.spec.js's mock.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fulfillChatStreamResult } from './helpers/mockChatStream.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('a booking created outside the normal UI flow appears on an already-open Bookings page once a chat turn completes, with no manual reload', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  const petName = `E2E Refresh Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  // Open the Bookings page FIRST, before the booking exists at all --
  // mirrors the real bug: the screen is already open when the mutation
  // happens elsewhere.
  await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
  await page.reload();
  await page.waitForTimeout(1500);

  const card = page.locator('.booked-card', { hasText: petName });
  await expect(card).toHaveCount(0);

  // The real mutation, through the real backend, happening "elsewhere" --
  // exactly as if the chat agent's own tool call had just created it.
  const hours = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];
  let bookingRes;
  for (let attempt = 0; attempt < 8 && !bookingRes?.success; attempt += 1) {
    const day = 2 + Math.floor(Math.random() * 25);
    const time = hours[Math.floor(Math.random() * hours.length)];
    bookingRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: `2027-08-${String(day).padStart(2, '0')}`, time_slot: time, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
  }
  expect(bookingRes.success).toBe(true);

  // Still not visible -- this page has no polling of its own, matching the
  // real app (confirms the next step is what actually causes the refresh,
  // not an incidental poll).
  await expect(card).toHaveCount(0);

  // The agent's own reasoning is stubbed (see file header); the turn
  // completing without pausing on an interrupt is the real, reusable
  // signal PawBotWidget fires PAWBOT_DATA_CHANGED_EVENT on.
  await page.route('http://localhost:8000/chat/stream', async (route) => {
    await fulfillChatStreamResult(route, { status: 'complete', reply: 'All set!' });
  });

  await page.locator('.pawbot-fab').click();
  await page.locator('.pawbot-input').fill('book me a grooming slot next week');
  await page.locator('.pawbot-send').click();
  await expect(page.locator('.pawbot-message-row-bot', { hasText: 'All set!' })).toBeVisible({ timeout: 10000 });

  // The actual thing under test: no reload, no navigation -- the booking
  // made outside this page's own lifecycle is now showing on it.
  await expect(card).toBeVisible({ timeout: 10000 });
});
