// Live Updates (photos) used to be entirely local (trackingUpdateStore.js --
// its own header comment admitted "the backend activity log has no media
// field yet"). Real POST/GET /tracking/live-updates now exist, photo-only
// by design (video capture removed from LiveCameraCapture.jsx entirely).
import { test, expect, chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const FRONTEND = 'http://localhost:5173';
const authFile = path.join(__dirname, '.auth', 'attendant2.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('Attendant sends a real photo update through the real device camera; the owner sees it on their own Live Tracking page', async () => {
  test.setTimeout(90000);
  test.skip(!fs.existsSync(authFile) || !fs.existsSync(fdAuthFile), 'Attendant (specialization: attendant) / Front Desk test credentials not available.');

  const attendantSession = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  const attendantUserId = attendantSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'user_id')?.value;
  const fdToken = readToken(fdAuthFile);

  // A one-off signup'd owner (same pattern as petTrackingNav.spec.js), not
  // the shared petOwner fixture account: that account has accumulated
  // hundreds of pets from other suites' runs, and the real My Pets page only
  // fetches the first page of listMyPets (no page_size override) -- a fresh
  // account guarantees our pet is the only one, so the UI check is real
  // rather than racing other suites' test data for a spot on page 1.
  const ownerEmail = `fe-e2e-liveupdate-owner-${Date.now()}@mailinator.com`;
  const ownerPassword = 'TestPass123!';
  await fetch(`${BASE}/auth/signup`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword, name: 'FE E2E LiveUpdate Owner' }),
  }).then((r) => r.json());
  const ownerLogin = await fetch(`${BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword }),
  }).then((r) => r.json());
  const poToken = ownerLogin?.data?.access_token;
  const poUserId = ownerLogin?.data?.user?.user_id;
  expect(poToken).toBeTruthy();

  // Setup (not under test): a real pet, a real QR, a real confirmed and
  // checked-in grooming booking, assigned to this attendant -- same proven
  // pipeline as frontdeskConfirmCheckinCheckout.spec.js / petTrackingNav.spec.js.
  // A cat, not a dog: the shared backend's dog-kennel pool is already
  // exhausted by other suites' bookings, while cat kennels still have room.
  const petName = `LiveUpdate Test Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Cat', breed: 'Mixed', age: 2, weight: 4, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const qrRes = await fetch(`${BASE}/tracking/generate`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ pet_id: petRes.pet_id }),
  }).then((r) => r.json());
  expect(qrRes.success).toBe(true);

  // This shared backend's calendar is densely packed with other suites'
  // bookings far into the future, so check real availability first instead
  // of guessing a day/slot combo blind.
  let submitRes, bookingId;
  for (let attempt = 0; attempt < 10 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 950 + attempt);
    const dateStr = d.toISOString().slice(0, 10);
    const avail = await fetch(`${BASE}/booking/availability?date=${dateStr}&service_type=grooming`, { headers: { Authorization: `Bearer ${poToken}` } }).then((r) => r.json());
    const slot = avail?.available_slots?.[0];
    if (!slot) continue;
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: dateStr, time_slot: slot, size: 'Cat', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(bookingId).toBeTruthy();

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);
  await fetch(`${BASE}/booking/manage/${bookingId}/assign-staff`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
    body: JSON.stringify({ staff_id: attendantUserId }),
  }).then((r) => r.json());

  const checkinRes = await fetch(`${BASE}/tracking/check-in`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
    body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: confirmRes.service_request_id }),
  }).then((r) => r.json());
  test.skip(!checkinRes.success, `Could not check in for this run (shared kennel capacity): ${checkinRes.message}`);

  // ── The real feature under test: a browser with a fake camera device ──
  const browser = await chromium.launch({
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  });
  const context = await browser.newContext({ storageState: authFile, permissions: ['camera'], baseURL: FRONTEND });
  const page = await context.newPage();
  const patchBodies = [];
  page.on('request', (req) => {
    if (req.url().includes('/tracking/live-updates') && req.method() === 'POST') patchBodies.push(req.postData());
  });

  try {
    await page.goto('/');

    await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
    await page.reload();
    await page.getByRole('button', { name: 'Live Updates', exact: true }).click({ timeout: 20000 });

    let apptCard;
    for (let i = 0; i < 15; i += 1) {
      await page.waitForTimeout(1500);
      apptCard = page.locator('.appt-card', { hasText: petName });
      if (await apptCard.count() > 0) break;
    }
    await expect(apptCard).toBeVisible({ timeout: 10000 });
    await apptCard.getByRole('button', { name: /Send Update/ }).click();

    // No video mode toggle anywhere in the real camera UI anymore.
    await apptCard.locator('.appt-composer__shot').click();
    await expect(page.locator('.live-cam')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.live-cam__mode')).toHaveCount(0);
    await page.waitForTimeout(1000); // let the fake camera stream actually start

    await page.getByRole('button', { name: 'Take photo' }).click();
    await expect(page.getByRole('button', { name: 'Use Photo' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: 'Use Photo' }).click();

    const sendBtn = apptCard.getByRole('button', { name: /Send to Owner/ });
    await expect(sendBtn).toBeEnabled();
    await sendBtn.click();
    await expect(sendBtn).toHaveCount(0, { timeout: 15000 }); // composer closes on success

    expect(patchBodies.length).toBeGreaterThan(0);
    const body = JSON.parse(patchBodies[0]);
    expect(body.booking_id).toBe(bookingId);
    expect(body.pet_id).toBe(petRes.pet_id);
    expect(body.mime).toBe('image/jpeg');
    expect(body.media).toMatch(/^data:image\/jpeg;base64,/);

    // Ground truth, then the real cross-view effect: the owner's own page.
    await expect(async () => {
      const check = await fetch(`${BASE}/tracking/live-updates/${petRes.pet_id}`, { headers: { Authorization: `Bearer ${readToken(authFile)}` } }).then((r) => r.json());
      expect(check.data.some((u) => u.booking_id === bookingId)).toBe(true);
    }).toPass({ timeout: 10000 });
  } finally {
    await context.close();
    await browser.close();
  }

  const poBrowser = await chromium.launch();
  const poContext = await poBrowser.newContext({ baseURL: FRONTEND });
  const poPage = await poContext.newPage();
  try {
    await poPage.goto('/');
    await poPage.evaluate(({ token, userId }) => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('role', 'pet_owner');
      localStorage.setItem('userName', 'FE E2E LiveUpdate Owner');
      localStorage.setItem('access_token', token);
      localStorage.setItem('user_id', userId || '');
      localStorage.setItem('currentView', 'mypet');
    }, { token: poToken, userId: poUserId });
    await poPage.reload();
    await poPage.waitForTimeout(1500);
    await poPage.locator('.pet-card', { hasText: petName }).click();
    await poPage.waitForTimeout(1000);
    await poPage.getByRole('button', { name: new RegExp(`Track ${petName}`) }).click();
    await expect(poPage.locator('.tracking-staff-update')).toBeVisible({ timeout: 15000 });
  } finally {
    await poContext.close();
    await poBrowser.close();
  }
});
