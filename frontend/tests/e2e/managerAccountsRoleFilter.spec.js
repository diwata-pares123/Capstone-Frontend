// Regression coverage for this pass's Accounts fix: a role-filter tab row
// derived live from the real accounts list (never a hardcoded role list),
// plus the "User" -> "Pet Owner" label fix and the improved search
// placeholder.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Accounts: role filter tabs reflect the real accounts list', () => {
  test('clicking a role tab shows only accounts of that role, and "All" restores the full list', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    const token = await page.evaluate(() => localStorage.getItem('access_token'));

    const accountsRes = await fetch('http://localhost:3000/api/auth/accounts?page_size=2000', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    const managerCount = accountsRes.data.filter((a) => a.role_id === 5).length;
    test.skip(managerCount === 0, 'No real Manager-role accounts exist right now to filter on.');

    await page.getByRole('button', { name: 'Accounts', exact: true }).click();
    await page.waitForTimeout(1000);

    await expect(page.getByPlaceholder('Search name, role, or email...')).toBeVisible();

    const tabs = page.locator('.accounts-tabs');
    await expect(tabs.getByRole('button', { name: 'Manager', exact: true })).toBeVisible();
    await expect(tabs.getByRole('button', { name: 'Pet Owner', exact: true })).toBeVisible();
    // "User" was the old, wrong label for role_id 4 -- it must not survive
    // anywhere in the tab row.
    await expect(tabs.getByRole('button', { name: 'User', exact: true })).toHaveCount(0);

    await tabs.getByRole('button', { name: 'Manager', exact: true }).click();
    await page.waitForTimeout(300);

    const rows = page.locator('.accounts-table .dashboard-table__row');
    await expect(rows).toHaveCount(managerCount);
    const roleCells = rows.locator('td:nth-child(3)');
    for (let i = 0; i < managerCount; i++) {
      await expect(roleCells.nth(i)).toHaveText('Manager');
    }

    await tabs.getByRole('button', { name: 'All', exact: true }).click();
    await page.waitForTimeout(300);
    await expect(rows).toHaveCount(accountsRes.data.filter((a) => a.role_id !== 1).length, { timeout: 15000 });
  });
});
