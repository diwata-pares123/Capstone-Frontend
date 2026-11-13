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
// Targets are picked from the real live data rather than hardcoded, so
// repeated runs (and whatever earlier runs already changed) never break.
// Stock/restock-request have no revert endpoint on the real backend, so
// this test leaves a small permanent footprint on the shared catalog (-1
// stock on one consumable, one restock flag set on another) -- the same
// kind of small, accepted real-data footprint already established
// elsewhere in this suite. The equipment condition change IS reversible
// (just another PATCH), so it's reverted in a finally block.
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

  const list = await fetch(`${BASE}/inventory/grooming-supplies`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
  const supplies = list.data;
  // GAP FIX: the real catalog has accumulated both exact duplicate names
  // (confirmed live -- e.g. "Behavior Test Conditioner" x4) and distinct
  // names that are substrings of one another (e.g. "Debug Conditioner" vs
  // "Debug Conditioner 4") -- the latter still breaks a name-based `hasText`
  // row locator (substring match), even though the names aren't identical.
  // A target is only safe to pick if no other row's name contains it, or is
  // contained by it, so the row locator below always resolves to exactly one row.
  const isUniquelyNamed = (s) => supplies.every((other) => other === s || (!other.name.includes(s.name) && !s.name.includes(other.name)));
  const useTarget = supplies.find((s) => s.kind === 'consumable' && s.stock > (s.low_stock_threshold ?? 0) + 1 && isUniquelyNamed(s));
  const restockTarget = supplies.find((s) => s.kind === 'consumable' && !s.restock_requested_at && s.supply_id !== useTarget?.supply_id && isUniquelyNamed(s));
  const conditionTarget = supplies.find((s) => s.kind === 'equipment' && isUniquelyNamed(s));
  expect(useTarget, 'a real consumable with headroom to safely decrement').toBeTruthy();
  expect(restockTarget, 'a real consumable with no pending restock request').toBeTruthy();
  expect(conditionTarget, 'at least one real equipment row').toBeTruthy();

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
