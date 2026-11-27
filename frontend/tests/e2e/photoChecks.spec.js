// AI verification of attendant Live Update photos (D4 of the shared
// cross-repo plan). Backend routes (tracking/live-updates/ai-check/*) were
// not deployed yet as of writing this -- confirmed against the finalized
// contract, not guessed. This CANNOT pass until Capstone-Backend AND
// Capstone-AI ship their halves; it documents the exact real behavior
// expected once they do, same discipline as every other spec in this file.
//
// The real AI worker isn't driven here -- there's no deterministic way to
// make a real vision model call a specific photo a "mismatch" on command
// (same justification already used for PawBot's own agent reasoning step
// in pawbotDataRefresh.spec.js/pawbotPaymentProof.spec.js). Instead, the
// one real thing the worker does that matters to the frontend --
// POST .../ai-check/result with a verdict -- is posted directly, exactly
// as the worker would once its own real vision call resolves. Everything
// else (the real photo send through the real attendant camera flow, the
// real settings/queue/notification endpoints, the real role boundaries)
// is real.
import { test, expect, chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const FRONTEND = 'http://localhost:5173';
const authFile = path.join(__dirname, '.auth', 'attendant2.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

function readToken(file) {
  const session = JSON.parse(fs.readFileSync(file, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('a flagged AI photo check appears for Front Desk/Business Owner, never for the owner or attendant, and mode "off" hides it from the worker queue', async () => {
  test.setTimeout(120000);
  test.skip(
    !fs.existsSync(authFile) || !fs.existsSync(fdAuthFile) || !fs.existsSync(boAuthFile),
    'Attendant (specialization: attendant) / Front Desk / Business Owner test credentials not available.',
  );

  const attendantSession = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  const attendantUserId = attendantSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'user_id')?.value;
  const fdToken = readToken(fdAuthFile);
  const boToken = readToken(boAuthFile);

  // Restore whatever mode this shared backend was already in when this
  // suite is done -- other suites/staff may rely on it, same care
  // paymentWindow.spec.js etc. take with shared state.
  const originalSettings = await fetch(`${BASE}/tracking/live-updates/ai-check/settings`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
  const originalMode = originalSettings?.mode;

  try {
    // ── Real setup: a fresh owner, a real pet, a real confirmed/checked-in
    // booking assigned to this attendant -- identical pipeline to
    // attendantLiveUpdates.spec.js (not modifying that file; it stays green). ──
    const ownerEmail = `fe-e2e-photocheck-owner-${Date.now()}@mailinator.com`;
    const ownerPassword = 'TestPass123!';
    await fetch(`${BASE}/auth/signup`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: ownerEmail, password: ownerPassword, name: 'FE E2E PhotoCheck Owner' }),
    }).then((r) => r.json());
    const ownerLogin = await fetch(`${BASE}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: ownerEmail, password: ownerPassword }),
    }).then((r) => r.json());
    const poToken = ownerLogin?.data?.access_token;
    expect(poToken).toBeTruthy();

    const petName = `PhotoCheck Test Pet ${Date.now()}`;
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

    let bookingId;
    for (let attempt = 0; attempt < 10 && !bookingId; attempt += 1) {
      const d = new Date();
      d.setDate(d.getDate() + 960 + attempt);
      const dateStr = d.toISOString().slice(0, 10);
      const avail = await fetch(`${BASE}/booking/availability?date=${dateStr}&service_type=grooming`, { headers: { Authorization: `Bearer ${poToken}` } }).then((r) => r.json());
      const slot = avail?.available_slots?.[0];
      if (!slot) continue;
      const submitRes = await fetch(`${BASE}/booking/submit`, {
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

    // Mode 'on' so a flagged verdict would really notify, for the rest of this test.
    await fetch(`${BASE}/tracking/live-updates/ai-check/settings`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
      body: JSON.stringify({ mode: 'on' }),
    });

    // ── Real attendant flow: send one real photo through the real camera UI. ──
    const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
    const context = await browser.newContext({ storageState: authFile, permissions: ['camera'], baseURL: FRONTEND });
    const page = await context.newPage();
    let updateId;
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
      await apptCard.locator('.appt-composer__shot').click();
      await expect(page.locator('.live-cam')).toBeVisible({ timeout: 10000 });
      await page.waitForTimeout(1000);
      await page.getByRole('button', { name: 'Take photo' }).click();
      await expect(page.getByRole('button', { name: 'Use Photo' })).toBeVisible({ timeout: 10000 });
      await page.getByRole('button', { name: 'Use Photo' }).click();
      const sendBtn = apptCard.getByRole('button', { name: /Send to Owner/ });
      await expect(sendBtn).toBeEnabled();
      await sendBtn.click();
      await expect(sendBtn).toHaveCount(0, { timeout: 15000 });

      // Ground truth: the real update now exists; capture its real update_id
      // (the attendant/owner's own GET response field the worker also reads).
      await expect(async () => {
        const check = await fetch(`${BASE}/tracking/live-updates/${petRes.pet_id}`, { headers: { Authorization: `Bearer ${readToken(authFile)}` } }).then((r) => r.json());
        const match = check.data.find((u) => u.booking_id === bookingId);
        expect(match).toBeTruthy();
        updateId = match.update_id;
      }).toPass({ timeout: 10000 });
    } finally {
      await context.close();
      await browser.close();
    }

    // ── The one stubbed step: the worker's own real vision-model call,
    // simulated by posting the exact verdict shape it would really send. ──
    const resultRes = await fetch(`${BASE}/tracking/live-updates/ai-check/result`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}`, 'Idempotency-Key': `photo-check:${updateId}` },
      body: JSON.stringify({ update_id: updateId, match: false, confidence: 0.12, observed: 'A blurred wall, no pet visible.', reason: 'Does not look like a pet.', model: 'groq:qwen/qwen3.8-27b' }),
    }).then((r) => r.json());
    expect(resultRes.success).toBe(true);

    // ── Front Desk sees it flagged in the real Photo Checks panel. ──
    const fdBrowser = await chromium.launch();
    const fdPage = await (await fdBrowser.newContext({ storageState: fdAuthFile, baseURL: FRONTEND })).newPage();
    try {
      await fdPage.goto('/');
      await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
      await fdPage.reload();
      await fdPage.getByRole('button', { name: 'Photo Checks', exact: true }).click({ timeout: 20000 });
      const row = fdPage.locator('.photo-checks__row', { hasText: petName });
      await expect(row).toBeVisible({ timeout: 15000 });
      await expect(row).toContainText('Flagged');
      await expect(row).toContainText('Does not look like a pet.');
    } finally {
      await fdBrowser.close();
    }

    // ── Business Owner sees the same flagged row via ManagerView's panel. ──
    const boBrowser = await chromium.launch();
    const boPage = await (await boBrowser.newContext({ storageState: boAuthFile, baseURL: FRONTEND })).newPage();
    try {
      await boPage.goto('/');
      await boPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await boPage.reload();
      await boPage.getByRole('button', { name: 'Photo Checks', exact: true }).click({ timeout: 20000 });
      const row = boPage.locator('.photo-checks__row', { hasText: petName });
      await expect(row).toBeVisible({ timeout: 15000 });
      await expect(row).toContainText('Flagged');
    } finally {
      await boBrowser.close();
    }

    // ── D5 ground truth: the owner's and attendant's own real GET response
    // for this exact update never carries ai_check at all. ──
    const ownerFeed = await fetch(`${BASE}/tracking/live-updates/${petRes.pet_id}`, { headers: { Authorization: `Bearer ${poToken}` } }).then((r) => r.json());
    const ownerItem = ownerFeed.data.find((u) => u.update_id === updateId);
    expect(ownerItem).toBeTruthy();
    expect(ownerItem.ai_check).toBeUndefined();

    const attendantFeed = await fetch(`${BASE}/tracking/live-updates/${petRes.pet_id}`, { headers: { Authorization: `Bearer ${readToken(authFile)}` } }).then((r) => r.json());
    const attendantItem = attendantFeed.data.find((u) => u.update_id === updateId);
    expect(attendantItem).toBeTruthy();
    expect(attendantItem.ai_check).toBeUndefined();

    // ── D5 UI ground truth: the owner's real Live Tracking page never
    // renders anything about this verdict, even though it has the photo. ──
    const poBrowser = await chromium.launch();
    const poPage = await (await poBrowser.newContext({ baseURL: FRONTEND })).newPage();
    try {
      await poPage.goto('/');
      await poPage.evaluate(({ token }) => {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('role', 'pet_owner');
        localStorage.setItem('userName', 'FE E2E PhotoCheck Owner');
        localStorage.setItem('access_token', token);
        localStorage.setItem('currentView', 'mypet');
      }, { token: poToken });
      await poPage.reload();
      await poPage.waitForTimeout(1500);
      await poPage.locator('.pet-card', { hasText: petName }).click();
      await poPage.waitForTimeout(1000);
      await poPage.getByRole('button', { name: new RegExp(`Track ${petName}`) }).click();
      await expect(poPage.locator('.tracking-staff-update')).toBeVisible({ timeout: 15000 });
      await expect(poPage.getByText(/flagged/i)).toHaveCount(0);
      await expect(poPage.getByText(/does not look like a pet/i)).toHaveCount(0);
    } finally {
      await poBrowser.close();
    }

    // ── Mode 'off' stops the worker from ever seeing new work: the
    // pending-queue endpoint (what the worker itself polls) goes empty. ──
    await fetch(`${BASE}/tracking/live-updates/ai-check/settings`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
      body: JSON.stringify({ mode: 'off' }),
    });
    const pendingRes = await fetch(`${BASE}/tracking/live-updates/ai-check/pending?limit=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    const pendingRows = Array.isArray(pendingRes) ? pendingRes : pendingRes?.data;
    expect(pendingRows?.length || 0).toBe(0);
  } finally {
    if (originalMode) {
      await fetch(`${BASE}/tracking/live-updates/ai-check/settings`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
        body: JSON.stringify({ mode: originalMode }),
      });
    }
  }
});
