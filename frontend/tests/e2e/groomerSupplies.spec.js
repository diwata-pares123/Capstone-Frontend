// Grooming Supplies/Equipment tracker (Pet Groomer's own not-for-sale
// consumables + equipment) was fully built but entirely local-only
// (groomingStore's SUPPLIES_KEY) -- a used-up consumable or an equipment
// condition change on one browser was invisible everywhere else, including
// a fresh session for the same account.
//
// This item was originally blocked on a real backend gap: GET/PATCH
// endpoints existed but the table had zero rows and there was no way to
// create one. Backend has now seeded the real catalog (14 rows, the exact
// same reference list this FE's own DEMO_SUPPLIES used) and added a
// Manager/BO-only POST for future catalog growth -- confirmed live before
// writing this test.
//
// GAP FIX: this used to pick targets out of the shared, ever-growing real
// catalog by name -- confirmed live that repeated runs (across many
// sessions) have both exhausted every consumable with "no pending restock
// request" (stock/restock-request have no revert endpoint on the real
// backend, so each run's restock flag is permanent) and accumulated
// duplicate/overlapping names that break a name-based row locator. Fixed
// the way the backend's own POST was built for: each run now creates its
// own fresh, uniquely-named consumable/equipment rows via
// POST /inventory/grooming-supplies (Manager-only), so every run gets a
// guaranteed-clean target instead of competing for a shrinking shared pool.
// The equipment condition change IS reversible (just another PATCH), so
// it's reverted in a finally block; the two fresh consumables are left as
// a small, permanent, accepted footprint, same as elsewhere in this suite.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const groomerAuthFile = path.join(__dirname, '.auth', 'attendant.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

const CONDITIONS = ['Good', 'Needs Maintenance', 'Damaged'];

test('Groomer uses a consumable, requests a restock, and updates equipment condition through the real UI; a completely fresh session shows the same real state', async ({ browser }) => {
  test.setTimeout(60000);
  test.skip(!fs.existsSync(groomerAuthFile), 'Groomer (specialization=groomer) test credentials not available.');

  const token = readToken(groomerAuthFile);

  // createGroomingSupply is @Roles(1, 5) -- Business Owner/Manager only, the
  // Groomer's own token can't create catalog rows. Using Manager's stable
  // credential for setup only, same pattern already used in
  // attendantGuestItems.spec.js; the actual thing under test stays the
  // Groomer's own session moving it through the real UI below.
  const envPath = path.join(__dirname, '..', '..', '.env.test');
  const envVars = {};
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const eq = line.indexOf('=');
    if (eq > 0) envVars[line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
  }
  const managerLogin = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: envVars.MANAGER_TEST_EMAIL, password: envVars.MANAGER_TEST_PASSWORD }),
  }).then((r) => r.json());
  const managerToken = managerLogin.data.access_token;

  const stamp = Date.now();
  const createSupply = (body) => fetch(`${BASE}/inventory/grooming-supplies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${managerToken}` },
    body: JSON.stringify(body),
  }).then((r) => r.json());

  const [useCreate, restockCreate, conditionCreate] = await Promise.all([
    createSupply({ kind: 'consumable', name: `E2E Use Target ${stamp}`, unit: 'bottles', stock: 5, low_stock_threshold: 1 }),
    createSupply({ kind: 'consumable', name: `E2E Restock Target ${stamp}`, unit: 'bottles', stock: 5, low_stock_threshold: 1 }),
    createSupply({ kind: 'equipment', name: `E2E Condition Target ${stamp}`, unit: 'unit', stock: 1, condition: 'Good' }),
  ]);
  expect(useCreate.success, 'fresh consumable created for the "use" step').toBe(true);
  expect(restockCreate.success, 'fresh consumable created for the "restock" step').toBe(true);
  expect(conditionCreate.success, 'fresh equipment created for the "condition" step').toBe(true);

  const useTarget = useCreate.data;
  const restockTarget = restockCreate.data;
  const conditionTarget = conditionCreate.data;
  const originalCondition = conditionTarget.condition;
  const nextCondition = CONDITIONS.find((c) => c !== originalCondition);

  const context = await browser.newContext({ storageState: groomerAuthFile });
  const page = await context.newPage();
  try {
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
    await page.reload();
    // GAP FIX: the Inventory nav button's accessible name includes its
    // low-stock badge count (e.g. "Inventory 9") whenever one is showing, so
    // an exact match on "Inventory" alone stops matching.
    await page.getByRole('button', { name: /^Inventory/ }).click({ timeout: 15000 });
    await page.waitForTimeout(800);

    const useRow = page.locator('tr.dashboard-table__row', { hasText: useTarget.name });
    await expect(useRow).toBeVisible({ timeout: 10000 });
    await useRow.getByRole('button', { name: 'Use 1' }).click();
    await expect(useRow).toContainText(`${useTarget.stock - 1} ${useTarget.unit}`, { timeout: 10000 });

    const restockRow = page.locator('tr.dashboard-table__row', { hasText: restockTarget.name });
    await restockRow.getByRole('button', { name: 'Request Restock' }).click();
    await expect(restockRow.getByText('Restock requested')).toBeVisible({ timeout: 10000 });

    await expect(async () => {
      const refreshed = await fetch(`${BASE}/inventory/grooming-supplies`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const u = refreshed.data.find((s) => s.supply_id === useTarget.supply_id);
      const r = refreshed.data.find((s) => s.supply_id === restockTarget.supply_id);
      expect(u.stock).toBe(useTarget.stock - 1);
      expect(r.restock_requested_at).toBeTruthy();
    }).toPass({ timeout: 10000 });

    await page.getByRole('button', { name: /Tools & Equipment/ }).click();
    await expect(page.getByLabel(`Condition of ${conditionTarget.name}`)).toBeVisible({ timeout: 10000 });
    await page.getByLabel(`Condition of ${conditionTarget.name}`).selectOption(nextCondition);
    await expect(page.getByLabel(`Condition of ${conditionTarget.name}`)).toHaveValue(nextCondition);

    await expect(async () => {
      const refreshed = await fetch(`${BASE}/inventory/grooming-supplies`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const c = refreshed.data.find((s) => s.supply_id === conditionTarget.supply_id);
      expect(c.condition).toBe(nextCondition);
    }).toPass({ timeout: 10000 });

    // Cross-session: a completely fresh browser context (isolated storage --
    // a local-store-backed page would show the original demo data here, not
    // this real, just-changed state) shows the exact same real numbers.
    const freshContext = await browser.newContext({ storageState: groomerAuthFile });
    const freshPage = await freshContext.newPage();
    try {
      await freshPage.goto('/');
      await freshPage.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
      await freshPage.reload();
      await freshPage.getByRole('button', { name: /^Inventory/ }).click({ timeout: 15000 });
      await freshPage.waitForTimeout(800);
      const freshUseRow = freshPage.locator('tr.dashboard-table__row', { hasText: useTarget.name });
      await expect(freshUseRow).toContainText(`${useTarget.stock - 1} ${useTarget.unit}`, { timeout: 10000 });
      const freshRestockRow = freshPage.locator('tr.dashboard-table__row', { hasText: restockTarget.name });
      await expect(freshRestockRow.getByText('Restock requested')).toBeVisible({ timeout: 10000 });
      await freshPage.getByRole('button', { name: /Tools & Equipment/ }).click();
      await expect(freshPage.getByLabel(`Condition of ${conditionTarget.name}`)).toHaveValue(nextCondition, { timeout: 10000 });
    } finally {
      await freshContext.close();
    }
  } finally {
    await fetch(`${BASE}/inventory/grooming-supplies/${conditionTarget.supply_id}/condition`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ condition: originalCondition }),
    }).catch(() => {});
    await context.close();
  }
});
