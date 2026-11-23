// Routine step completion ("Mark Done") used to be pure local React state
// (doneMap in ScheduleView.jsx) -- lost on reload, invisible to anyone else.
// Real GET/POST /facility/routine-completions now exist, keyed by a stable
// step_key (not array position) computed in buildRoutine().
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const authFile = path.join(__dirname, '.auth', 'attendant2.json');
const poAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('marking a real routine step done persists to the real backend, and survives a reload', async ({ page }) => {
  test.setTimeout(120000);
  test.skip(!fs.existsSync(authFile) || !fs.existsSync(poAuthFile) || !fs.existsSync(fdAuthFile), 'Attendant (specialization: attendant) / Pet Owner / Front Desk test credentials not available.');

  const attendantSession = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  const attendantUserId = attendantSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'user_id')?.value;
  const attendantToken = readToken(authFile);
  const poToken = readToken(poAuthFile);
  const fdToken = readToken(fdAuthFile);

  // ScheduleView.jsx auto-anchors to "today, else this attendant's own
  // latest-dated assigned booking" -- this shared account already has
  // bookings scattered up to a century out, so the new one needs to be
  // strictly later than all of them or the calendar opens on the wrong week.
  // ScheduleView loads the full paginated list, not just its first page.
  const existingBookings = [];
  for (let page = 1; page <= 20; page += 1) {
    const existing = await fetch(`${BASE}/booking/manage/list?page=${page}&page_size=500`, { headers: { Authorization: `Bearer ${attendantToken}` } }).then((r) => r.json());
    expect(existing.success).toBe(true);
    existingBookings.push(...(existing.bookings || []));
    if (page >= (existing.pagination?.total_pages || 1)) break;
  }
  const latestExisting = existingBookings.reduce((max, b) => (b.booking_date > max ? b.booking_date : max), '2026-01-01');
  const daysUntilPastLatest = Math.ceil((new Date(`${latestExisting}T00:00:00`) - new Date()) / 86400000) + 30;

  // Setup (not under test): a real pet, a real confirmed grooming booking,
  // assigned specifically to this attendant (booking/manage/list scopes
  // role 3 to its own assigned bookings only).
  const petName = `Routine Test Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes, bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + daysUntilPastLatest + attempt);
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: d.toISOString().slice(0, 10), time_slot: TIME_SLOTS[attempt % TIME_SLOTS.length], size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(bookingId).toBeTruthy();

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);
  const assignRes = await fetch(`${BASE}/booking/manage/${bookingId}/assign-staff`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
    body: JSON.stringify({ staff_id: attendantUserId }),
  }).then((r) => r.json());
  expect(assignRes.success).toBe(true);

  // ── The real feature under test ──
  const patchBodies = [];
  page.on('request', (req) => {
    if (req.url().includes('/facility/routine-completions') && req.method() === 'POST') patchBodies.push(req.postData());
  });

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await page.reload();
  await page.getByRole('button', { name: 'Schedule', exact: true }).click({ timeout: 20000 });

  const event = page.locator('.gs-event', { hasText: petName });
  await expect(event).toBeVisible({ timeout: 20000 });
  await event.click();

  const firstStepRow = page.locator('.gs-tl-row').first();
  await expect(firstStepRow).toBeVisible({ timeout: 10000 });
  const doneBtn = firstStepRow.locator('.gs-done-btn');
  await expect(doneBtn).toHaveText(/Mark done/);
  await doneBtn.click();

  await expect(doneBtn).toHaveText('Done', { timeout: 20000 });
  expect(patchBodies.length).toBeGreaterThan(0);
  const body = JSON.parse(patchBodies[0]);
  expect(body.booking_id).toBe(bookingId);
  expect(body.step_key).toMatch(/^arrival-1$/); // every routine starts with an "arrival" step
  expect(body.done).toBe(true);

  // Ground truth: a completely fresh load re-fetches from the real backend,
  // not from anything cached client-side -- proves this is real persistence.
  await page.reload();
  await page.getByRole('button', { name: 'Schedule', exact: true }).click({ timeout: 20000 });
  await page.locator('.gs-event', { hasText: petName }).click();
  const firstStepRowAgain = page.locator('.gs-tl-row').first();
  await expect(firstStepRowAgain.locator('.gs-done-btn')).toHaveText('Done', { timeout: 10000 });

  const check = await fetch(`${BASE}/facility/routine-completions?booking_ids=${bookingId}`, { headers: { Authorization: `Bearer ${readToken(authFile)}` } }).then((r) => r.json());
  expect(check.data.some((c) => c.booking_id === bookingId && c.step_key === 'arrival-1')).toBe(true);

  // Unmark through the real UI too -- real DELETE-equivalent (done: false).
  await firstStepRowAgain.locator('.gs-done-btn').click();
  await expect(firstStepRowAgain.locator('.gs-done-btn')).toHaveText(/Mark done/, { timeout: 10000 });
  await expect(async () => {
    const after = await fetch(`${BASE}/facility/routine-completions?booking_ids=${bookingId}`, { headers: { Authorization: `Bearer ${readToken(authFile)}` } }).then((r) => r.json());
    expect(after.data.some((c) => c.booking_id === bookingId && c.step_key === 'arrival-1')).toBe(false);
  }).toPass({ timeout: 10000 });
});
