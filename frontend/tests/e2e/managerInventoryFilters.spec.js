// Regression coverage for this pass's Inventory fixes: category tabs are now
// derived live from the real catalog's `type` field instead of a hardcoded
// list that never matched any real value, a category that's 100% inactive
// (e.g. "x", "consumables" -- confirmed live) is hidden by default and only
// reappears once "Show inactive items" is checked, active items sort first
// within a category, and the Add Supply form's category field is now a free
// -text input backed by a <datalist> of real categories instead of a dead
// CustomSelect.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Inventory: category tabs and inactive-items toggle reflect the real catalog', () => {
  test('a category with zero active items is hidden by default, and only Show inactive items brings it back', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    const token = await page.evaluate(() => localStorage.getItem('access_token'));

    // Ground truth: confirmed live, "consumables" and "x" currently have 0
    // active items -- a category with real active stock is used as the
    // control to prove the tabs aren't just all hidden/all shown together.
    const catalog = await fetch('http://localhost:3000/api/inventory?page_size=3000', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    const byType = {};
    for (const item of catalog.data) {
      byType[item.type] = byType[item.type] || { active: 0, inactive: 0 };
      byType[item.type][item.is_active ? 'active' : 'inactive']++;
    }
    const zeroActiveCategory = Object.entries(byType).find(([, c]) => c.active === 0 && c.inactive > 0)?.[0];
    const someActiveCategory = Object.entries(byType).find(([, c]) => c.active > 0)?.[0];
    test.skip(!zeroActiveCategory || !someActiveCategory, 'Real catalog no longer has both a fully-inactive and an active category to contrast.');

    await page.getByRole('button', { name: 'Inventory', exact: true }).click();
    await page.waitForTimeout(1000);

    const tabs = page.locator('.inventory-tabs');
    await expect(tabs.getByRole('button', { name: someActiveCategory, exact: true })).toBeVisible();
    await expect(tabs.getByRole('button', { name: zeroActiveCategory, exact: true })).toHaveCount(0);

    await page.getByLabel('Show inactive items').check();
    await page.waitForTimeout(300);
    await expect(tabs.getByRole('button', { name: zeroActiveCategory, exact: true })).toBeVisible();

    // Clicking it now shows its real (inactive) rows instead of landing on
    // an empty "No data available" state.
    await tabs.getByRole('button', { name: zeroActiveCategory, exact: true }).click();
    await expect(page.locator('.dashboard-table__body')).not.toContainText('No data available');
    await expect(page.locator('.dashboard-table__body .inventory-inactive-tag').first()).toBeVisible();

    await page.getByLabel('Show inactive items').uncheck();
    await page.waitForTimeout(300);
    await expect(tabs.getByRole('button', { name: zeroActiveCategory, exact: true })).toHaveCount(0);
  });

  test('within a category, active items are sorted before inactive ones', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    const token = await page.evaluate(() => localStorage.getItem('access_token'));

    const catalog = await fetch('http://localhost:3000/api/inventory?page_size=3000', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    const byType = {};
    for (const item of catalog.data) {
      byType[item.type] = byType[item.type] || { active: 0, inactive: 0 };
      byType[item.type][item.is_active ? 'active' : 'inactive']++;
    }
    // A category with both active AND inactive items is the only one where
    // "active-first" is actually a meaningful, checkable claim.
    const mixedCategory = Object.entries(byType).find(([, c]) => c.active > 0 && c.inactive > 0)?.[0];
    test.skip(!mixedCategory, 'Real catalog no longer has a category mixing active and inactive items.');

    await page.getByRole('button', { name: 'Inventory', exact: true }).click();
    await page.waitForTimeout(1000);
    await page.getByLabel('Show inactive items').check();
    await page.locator('.inventory-tabs').getByRole('button', { name: mixedCategory, exact: true }).click();
    await page.waitForTimeout(300);

    const firstRow = page.locator('.dashboard-table__body .dashboard-table__row').first();
    await expect(firstRow.locator('.inventory-inactive-tag')).toHaveCount(0);
  });

  test('Add Supply category field offers the real shared category list', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Inventory', exact: true }).click();
    await page.waitForTimeout(1000);

    // GAP FIX (test only): this field used to be a free-text input backed by
    // a <datalist> -- now a CustomSelect restricted to the real shared
    // INVENTORY_CATEGORIES list (src/data/inventoryData.js, modelled on the
    // store's own inventory sheets) plus whatever extra categories already
    // exist live. "Grooming" and "Food" are both in that static list, so
    // their presence here just confirms the dropdown renders the real
    // shared list at all, not a stale/empty one.
    await page.getByRole('button', { name: '+ Add Supply' }).click();
    const categoryField = page.locator('.inventory-field', { hasText: 'Category' });
    await categoryField.locator('.custom-select__trigger').click();
    const options = categoryField.locator('.custom-select__option');
    await expect(options).not.toHaveCount(0);
    await expect(categoryField.locator('.custom-select__option', { hasText: 'Grooming' })).toBeVisible();
    await expect(categoryField.locator('.custom-select__option', { hasText: 'Food' })).toBeVisible();
  });
});
