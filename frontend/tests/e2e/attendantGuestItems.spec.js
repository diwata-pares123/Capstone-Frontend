// Phase 4 / Section 7 close-out: the one remaining flow that was blocked on
// a credential, not on code -- AttendantInventoryView.jsx's guest-item
// lend/return/clean/damage tab only renders its guest-item UI when
// specialization === 'attendant' (both attendant and groomer share the same
// "Inventory" nav tab in GrommerAttendantView.jsx, which switches content
// internally based on isGroomer). The shared 'attendant' credential used
// everywhere else this session is actually specialization: 'groomer' --
// this uses the new, separate ATTENDANT2_TEST_EMAIL/PASSWORD credential,
// created specifically with specialization: 'attendant'.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'attendant2.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test('Attendant can lend, return, clean, and report damage on a real guest item through the UI', async ({ page }) => {
  test.skip(!fs.existsSync(authFile), 'No specialization:"attendant" test credential available -- set ATTENDANT2_TEST_EMAIL/PASSWORD.');

  test.setTimeout(60000);

  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));

  // createGuestItem is @Roles(1, 5) -- Business Owner/Manager only, the
  // Attendant's own token can't create one. Using Manager's stable
  // credential for setup only; the actual thing under test stays the
  // Attendant's own session moving it through the real UI below.
  const envPath = path.join(__dirname, '..', '..', '.env.test');
  const envVars = {};
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const eq = line.indexOf('=');
    if (eq > 0) envVars[line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
  }
  const managerLogin = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: envVars.MANAGER_TEST_EMAIL, password: envVars.MANAGER_TEST_PASSWORD }),
  }).then((r) => r.json());
  const managerToken = managerLogin.data.access_token;

  const itemName = `E2E Guest Towel ${Date.now()}`;
  const createRes = await fetch('http://localhost:3000/api/supplies/guest-items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${managerToken}` },
    body: JSON.stringify({ name: itemName, category: 'linen', available: 1 }),
  }).then((r) => r.json());
  expect(createRes.success).toBe(true);
  const itemId = createRes.data.item_id;

  await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await page.reload();
  await page.waitForTimeout(1000);

  // GAP FIX: the Inventory nav button's accessible name includes its
  // low-stock badge count (e.g. "Inventory 9") whenever one is showing, so
  // an exact match on "Inventory" alone stops matching -- same pattern
  // already handled this way in managerBoFixesNov01.spec.js.
  await page.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
  await page.getByRole('tab', { name: /Guest Items/i }).click();
  await page.getByPlaceholder('Search items').fill(itemName);

  const card = page.locator('.ai-card', { hasText: itemName });
  await expect(card).toBeVisible({ timeout: 10000 });

  const countFor = (label) => card.locator('.ai-count', { hasText: label }).locator('strong');

  // Starts as 1 available, 0 everywhere else.
  await expect(countFor('Available')).toHaveText('1');
  await expect(countFor('In use')).toHaveText('0');

  // Each move is optimistic in the UI (updates the count instantly, before
  // the real network round-trip resolves) -- clicking the next button too
  // soon can race ahead of the server, which then rejects that next move
  // as stale (e.g. "Report damage" reading available=0 because "Mark
  // cleaned" hadn't landed yet) and silently reverts via the catch-path
  // refetch. Waiting for each move's real response before the next click
  // keeps this deterministic.
  const moveResponse = () => page.waitForResponse((res) => res.url().includes('/supplies/guest-items/') && res.url().includes('/move') && res.request().method() === 'POST');

  // Lend out: available -> in use
  const lendOut = moveResponse();
  await card.getByRole('button', { name: 'Lend out' }).click();
  await lendOut;
  await expect(countFor('In use')).toHaveText('1', { timeout: 10000 });
  await expect(countFor('Available')).toHaveText('0');

  // Return: in use -> to clean
  const returnMove = moveResponse();
  await card.getByRole('button', { name: 'Return' }).click();
  await returnMove;
  await expect(countFor('To clean')).toHaveText('1', { timeout: 10000 });
  await expect(countFor('In use')).toHaveText('0');

  // Mark cleaned: to clean -> available
  const markCleaned = moveResponse();
  await card.getByRole('button', { name: 'Mark cleaned' }).click();
  await markCleaned;
  await expect(countFor('Available')).toHaveText('1', { timeout: 10000 });
  await expect(countFor('To clean')).toHaveText('0');

  // Report damage: available -> damaged
  const reportDamage = moveResponse();
  await card.getByRole('button', { name: 'Report damage' }).click();
  await reportDamage;
  await expect(countFor('Damaged')).toHaveText('1', { timeout: 10000 });
  await expect(countFor('Available')).toHaveText('0');

  // Ground truth against the real backend.
  const check = await fetch('http://localhost:3000/api/supplies/guest-items', {
    headers: { Authorization: `Bearer ${token}` },
  }).then((r) => r.json());
  const match = check.data.find((g) => g.item_id === itemId);
  expect(match).toBeTruthy();
  expect(match.available).toBe(0);
  expect(match.damaged).toBe(1);
});
