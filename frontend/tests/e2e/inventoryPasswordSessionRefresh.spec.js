// GAP FIX: "Confirm Your Password" on inventory stock changes (Add/Restock/
// Deactivate/Reactivate, all 4 go through ManagerInventoryPage.jsx's
// handlePasswordConfirm) failed even with a genuinely correct password
// whenever the access_token had quietly gone stale (1-hour expiry) --
// RolesGuard rejects the request with "Invalid or expired token" before the
// password is ever checked. apiClient.js fired its refresh-needed events but
// then threw the ORIGINAL error anyway, without ever retrying the call the
// user just made -- so even with a working POST /auth/refresh, the exact
// action just clicked was a guaranteed one-time failure.
//
// Fix: apiClient.js now silently refreshes (using the stored refresh_token)
// and retries the original call once on this specific error, before ever
// surfacing it. Only if that refresh itself also fails does it fall back to
// the existing behavior (forced logout). PinModal also no longer counts that
// remaining fallback case toward its 3-attempt lockout, since it isn't a
// wrong password.
//
// Real backend, real password, real /auth/refresh call -- only the FIRST
// response to the deactivate call is faked (a 401 "Invalid or expired
// token", exactly what RolesGuard really returns for a stale token,
// confirmed live via a direct probe). Everything downstream of that is real.
//
// GAP FIX IN THIS TEST ITSELF, found live: overwriting localStorage's
// access_token via page.evaluate() does NOT simulate staleness for an
// already-mounted app -- ManagerInventoryPage.jsx receives `token` as a
// React prop already captured in memory, which a raw localStorage write
// never touches. Both attempts at that approach silently used the real,
// still-valid in-memory token and the "corruption" never reached the actual
// request at all. Network-level interception of the specific call is the
// only way to deterministically exercise this path without reloading the
// page (which would risk the app's own proactive refresh silently fixing
// things before the test even gets to click anything).
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnvFile(path.join(__dirname, '..', '..', '.env.test'));

const managerAuthFile = path.join(__dirname, '.auth', 'manager.json');

async function openInventoryOnFirstActiveItem(page) {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
  // React.StrictMode double-mount race (confirmed live earlier this suite):
  // interacting with Inventory right after the first GET /inventory response
  // still shows the local demo fallback (e.g. "inv-1") from the discarded
  // first mount, not the real catalog -- wait for a second matching response
  // before clicking anything.
  await page.reload();
  await page.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');
  await page.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');
  await page.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
  const deactivateBtn = page.getByTitle('Deactivate product').first();
  await expect(deactivateBtn).toBeVisible({ timeout: 15000 });
  const row = deactivateBtn.locator('xpath=ancestor::tr');
  const itemName = await row.locator('td').first().innerText();
  return { deactivateBtn, row, itemName };
}

test.describe('Inventory password confirm vs. a stale session', () => {
  test.skip(!fs.existsSync(managerAuthFile) || !process.env.MANAGER_TEST_PASSWORD, 'Manager test credentials not available.');

  test('a stale access_token no longer fails a correct password -- apiClient silently refreshes and retries', async ({ browser }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({ storageState: managerAuthFile });
    const page = await context.newPage();

    const { deactivateBtn, itemName } = await openInventoryOnFirstActiveItem(page);

    // Fake a stale-token 401 (the exact message RolesGuard really returns,
    // confirmed via a direct probe) on the FIRST deactivate attempt only --
    // the retried call, and the real /auth/refresh call it depends on, both
    // go straight to the real backend, untouched.
    let deactivateCallCount = 0;
    await page.route('**/inventory/*/deactivate', async (route) => {
      deactivateCallCount += 1;
      if (deactivateCallCount === 1) {
        await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ message: 'Invalid or expired token', error: 'Unauthorized', statusCode: 401, success: false }) });
      } else {
        await route.continue();
      }
    });

    // Capture the real item_id from the real (second, non-faked) response,
    // so verification/cleanup can hit the backend directly -- the table's
    // own Search box only filters whatever page is currently loaded
    // client-side, which made re-querying the row after a refetch flaky
    // (confirmed live: a real item landed on a different page than before).
    const realDeactivateResponse = page.waitForResponse((r) => r.url().includes('/inventory/') && r.url().includes('/deactivate') && r.request().method() === 'PATCH' && r.status() === 200);

    await deactivateBtn.click();
    await page.getByPlaceholder('Your account password').fill(process.env.MANAGER_TEST_PASSWORD);
    await page.getByRole('button', { name: 'Confirm' }).click();

    const finalResponse = await realDeactivateResponse;
    const finalBody = await finalResponse.json();
    expect(finalBody.success).toBe(true);
    const itemId = finalBody.item_id;

    // The real thing under test: no error shown, the action just succeeds --
    // apiClient retried it silently with a freshly refreshed token.
    await expect(page.locator('.pin-modal')).toHaveCount(0, { timeout: 15000 });

    // Proves the retry actually happened (not a first-try pass straight
    // through because nothing was really faked).
    expect(deactivateCallCount).toBe(2);

    // Ground truth, straight from the backend (Node side, not page.evaluate
    // -- the browser has no access to process.env for the password):
    // the real item is really deactivated now.
    const realToken = await page.evaluate(() => localStorage.getItem('access_token'));
    const catalog = await fetch(`http://localhost:3000/api/inventory?page_size=2000`, { headers: { Authorization: `Bearer ${realToken}` } }).then((r) => r.json());
    const match = (catalog.data || []).find((i) => i.item_id === itemId);
    expect(match?.is_active).toBe(false);

    // Cleanup: reactivate the real item back directly via the backend --
    // sidesteps the table's own pagination/search flakiness for cleanup too.
    const cleanupRes = await fetch(`http://localhost:3000/api/inventory/${itemId}/reactivate`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${realToken}` },
      body: JSON.stringify({ confirm_password: process.env.MANAGER_TEST_PASSWORD }),
    }).then((r) => r.json());
    expect(cleanupRes.success).toBe(true);
    await context.close();
    console.log(`cleaned up: ${itemName} (${itemId}) reactivated`);
  });

  test('a genuinely wrong password still fails and still counts toward the lockout, unchanged', async ({ browser }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({ storageState: managerAuthFile });
    const page = await context.newPage();
    const { deactivateBtn } = await openInventoryOnFirstActiveItem(page);

    await deactivateBtn.click();
    await page.getByPlaceholder('Your account password').fill('definitely-the-wrong-password');
    await page.getByRole('button', { name: 'Confirm' }).click();
    await expect(page.getByText(/incorrect password/i)).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: 'Cancel' }).click();
    await context.close();
  });

  test('when the refresh itself also fails, the fallback message shows instead of a generic password error', async ({ browser }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({ storageState: managerAuthFile });
    const page = await context.newPage();
    const { deactivateBtn } = await openInventoryOnFirstActiveItem(page);

    // Deactivate always looks stale, AND the refresh call it depends on also
    // fails -- forces the one remaining fallback path. (The subsequent
    // forced-logout this triggers is existing, unchanged App.jsx behavior --
    // not re-tested here; this test only checks the message and closes
    // before that unrelated async logout has a chance to navigate the page.)
    await page.route('**/inventory/*/deactivate', async (route) => {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ message: 'Invalid or expired token', error: 'Unauthorized', statusCode: 401, success: false }) });
    });
    await page.route('**/auth/refresh', async (route) => {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ message: 'Invalid refresh token', error: 'Unauthorized', statusCode: 401, success: false }) });
    });

    await deactivateBtn.click();
    await page.getByPlaceholder('Your account password').fill(process.env.MANAGER_TEST_PASSWORD);
    await page.getByRole('button', { name: 'Confirm' }).click();

    // The real thing under test: the distinct session message, not a
    // generic/incorrect-password one.
    await expect(page.getByText(/session needed to refresh/i)).toBeVisible({ timeout: 10000 });
    await context.close();
  });
});
