// GAP FIX: Attendant/Groomer (role 3) filing a restock request on a real
// consumable from their own Inventory tab (AttendantInventoryView.jsx /
// GroomerInventoryView.jsx's requestRestock -> setPurchaseRequest ->
// POST /inventory/:item_id/purchase-request) used to fail -- first a real
// 403 (the gateway controller's @Roles(1, 2, 5) never included role 3),
// then after that alone was widened, a real 500 ("new row violates row-
// level security policy for table purchase_requests", a SEPARATE RLS
// policy on inventory.purchase_requests also hardcoded to roles (1, 2, 5)).
// Both gates are now widened to include role 3. This proves the real,
// end-to-end promise the FE code's own comment makes: an Attendant's
// restock request actually reaches Front Desk/Manager/Business Owner's
// Inventory pages, through the real UI on both ends, not just a raw API
// call -- and that this used to silently no-op (the existing
// `.catch(() => {})` around the call meant the attendant saw "Requested"
// either way, success or failure).
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
const attendant2AuthFile = path.join(__dirname, '.auth', 'attendant2.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test.describe('Attendant restock request reaches Front Desk (role-3 purchase-request gap)', () => {
  test.skip(
    !fs.existsSync(boAuthFile) || !fs.existsSync(attendant2AuthFile) || !fs.existsSync(fdAuthFile),
    'Business Owner / Attendant(specialization) / Front Desk test credentials not available.'
  );

  test('Attendant requests a restock on a real out-of-stock consumable through the UI; a real 201 is saved, and Front Desk\'s own real Inventory page shows it Pending', async ({ browser }) => {
    test.setTimeout(60000);
    const boToken = readToken(boAuthFile);

    // ── Setup (not under test): PATCH /inventory/:item_id is Business
    //    Owner-only -- make one real catalog consumable, in an Attendant-
    //    visible category, genuinely out of stock, and clear any leftover
    //    request on it first so this test's own request is unambiguous. ──
    // Real backend field is `type` (not `category` -- that's a FE-side
    // rename applied when the catalog is mapped into app state), and the
    // real catalog is 2,400+ items across 2 pages at this page_size.
    const catalog = await fetch(`${BASE}/inventory?page_size=2000`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
    const catalog2 = catalog.pagination?.total_pages > 1
      ? await fetch(`${BASE}/inventory?page_size=2000&page=2`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json())
      : { data: [] };
    const allItems = [...(catalog.data || []), ...(catalog2.data || [])];
    const target = allItems.find((i) => ['Food', 'Treats', 'Pee Pads & Diapers', 'General Inventory'].includes(i.type) && i.is_active !== false);
    expect(target).toBeTruthy();
    const itemId = target.item_id;
    const originalStock = target.stock_quantity;

    await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { method: 'DELETE', headers: { Authorization: `Bearer ${boToken}` } }).catch(() => {});
    const setLow = await fetch(`${BASE}/inventory/${itemId}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
      body: JSON.stringify({ stock_quantity: 0 }),
    }).then((r) => r.json());
    expect(setLow.success).toBe(true);

    try {
      // ── The real thing under test: Attendant files the request through
      //    the real UI, not a raw API call. ──
      const attendantContext = await browser.newContext({ storageState: attendant2AuthFile });
      const attendantPage = await attendantContext.newPage();
      await attendantPage.goto('/');
      await attendantPage.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
      // Must wait for the real GET /inventory response before interacting --
      // GrommerAttendantView.jsx's `inventory={apiInventory || inventory}`
      // falls back to the local DEMO catalog (which also has an item named
      // "Bed sheet" under a fake local id like "inv-18") until that real
      // fetch resolves. React.StrictMode (dev server, which e2e runs
      // against) double-mounts this effect -- the FIRST of the two catalog
      // fetches resolves but is immediately discarded as "cancelled" from
      // the stale mount, so one successful 200 is not enough of a signal;
      // confirmed live that interacting right after only the first one
      // still silently hits the local fallback item. Waiting for two
      // matching responses reliably lands after the real, uncancelled one.
      await attendantPage.reload();
      await attendantPage.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');
      await attendantPage.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');

      // Badge-count exact-match issue already fixed elsewhere this suite.
      await attendantPage.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
      await attendantPage.getByRole('tab', { name: 'Consumables' }).click();
      await attendantPage.getByPlaceholder('Search items').fill(target.name);

      const row = attendantPage.locator('.ai-row', { hasText: target.name });
      await expect(row).toBeVisible({ timeout: 10000 });
      const requestBtn = row.getByRole('button', { name: /Request restock/i });
      await expect(requestBtn).toBeVisible();

      await requestBtn.click();
      // The button flips to "Requested" the instant the LOCAL
      // restockRequestStore is updated -- optimistic, not a backend
      // confirmation. This is exactly why the original gap was silent: the
      // button honestly can't tell success from failure here, so the real
      // signal has to come from the backend itself, polled with retry
      // since the real POST is still in flight when the label flips.
      await expect(row.getByRole('button', { name: /Requested/i })).toBeVisible({ timeout: 5000 });

      // ── Ground truth: the real backend actually saved it (this is the
      //    actual regression under test -- it used to be a real 403, then
      //    after that alone was widened, a real 500 from a separate RLS
      //    policy, both silently swallowed by the UI's own .catch(() => {})). ──
      await expect(async () => {
        const afterRequest = await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
        expect(afterRequest.success).toBe(true);
        expect(afterRequest.data?.status).toBe('Pending');
        expect(afterRequest.data?.requested_by).toBeTruthy();
      }).toPass({ timeout: 10000 });
      await attendantContext.close();

      // ── The actual promise this feature makes, through the real UI on
      //    the receiving end too: Front Desk's own Inventory page (the one
      //    with the dedicated Purchase Request column) shows it Pending. ──
      const fdContext = await browser.newContext({ storageState: fdAuthFile });
      const fdPage = await fdContext.newPage();
      await fdPage.goto('/');
      await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
      await fdPage.reload();
      await fdPage.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
      await fdPage.getByPlaceholder('Search').fill(target.name);

      const fdRow = fdPage.locator('tr', { hasText: target.name });
      await expect(fdRow).toBeVisible({ timeout: 15000 });
      await expect(fdRow.locator('.fd-inv-slip-cell').first()).toContainText('Pending');
      await fdContext.close();
    } finally {
      // ── Cleanup: never leave a real catalog item altered. ──
      await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { method: 'DELETE', headers: { Authorization: `Bearer ${boToken}` } }).catch(() => {});
      await fetch(`${BASE}/inventory/${itemId}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
        body: JSON.stringify({ stock_quantity: originalStock }),
      }).catch(() => {});
    }
  });

  test('a role that was never meant to have access (Pet Owner) still gets a real 403 on the same endpoint -- the widened gate did not loosen anything else', async () => {
    const poAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
    test.skip(!fs.existsSync(poAuthFile), 'No Pet Owner test credential available.');
    const poToken = readToken(poAuthFile);
    const boToken = readToken(boAuthFile);

    const catalog = await fetch(`${BASE}/inventory?page_size=1`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
    const itemId = catalog.data?.[0]?.item_id;
    expect(itemId).toBeTruthy();

    const res = await fetch(`${BASE}/inventory/${itemId}/purchase-request`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ quantity_requested: 1, requested_by: 'E2E Pet Owner Probe', date_requested: new Date().toISOString().slice(0, 10), notes: 'should be rejected' }),
    });
    expect(res.status).toBe(403);
  });
});
