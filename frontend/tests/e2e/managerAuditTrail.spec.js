// New test case, not a bug fix: GET /audit-log access (403 for Front Desk,
// 200 for Business Owner/Manager) is already integration-tested, but no
// test confirmed the Audit Trail tab itself actually renders real entries,
// or that a real staff action produces one. Closes that coverage gap.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Audit Trail: real entries, produced by a real action', () => {
  test('deactivating a real account produces a real audit entry visible in the UI', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    const token = await page.evaluate(() => localStorage.getItem('access_token'));

    // A throwaway staff account, created solely to be deactivated -- the
    // real, traceable action under test.
    const email = `e2e-audit-${Date.now()}@mailinator.com`;
    const created = await fetch(`${BASE}/auth/accounts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: 'E2E Audit Target', email, password: 'TestPass123!', role_id: 2 }),
    }).then((r) => r.json());
    expect(created.success).toBe(true);
    const userId = created.data.user_id;

    const deactivateAt = Date.now();
    const deactivateRes = await fetch(`${BASE}/auth/accounts/${userId}/deactivate`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(deactivateRes.success).toBe(true);

    // Ground truth: the real backend log picked up this exact action. This
    // is a GLOBAL log across every staff account, continuously written to
    // by whatever else is real right now -- so "our entry is position 0" is
    // the wrong assertion; "a /deactivate entry landed within the last few
    // seconds" is the real, checkable claim.
    await expect(async () => {
      const afterLog = await fetch(`${BASE}/audit-log?page_size=20`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const match = afterLog.data.find((e) => e.endpoint?.includes('/deactivate') && new Date(e.timestamp).getTime() >= deactivateAt - 2000);
      expect(match).toBeTruthy();
      expect(match.success).toBe(true);
    }).toPass({ timeout: 8000 });

    await page.getByRole('button', { name: 'Audit Trail', exact: true }).click();
    await page.waitForTimeout(1200);

    // isReal path: Successful/Failed metrics replace the demo Front
    // Desk/Grooming ones -- confirms the tab is reading the real log, not
    // the local-only fallback.
    await expect(page.locator('.audit-metrics')).toContainText('Successful');
    await expect(page.locator('.audit-metrics')).toContainText('Failed');

    await page.locator('.audit-search').fill('Deactivated account');
    await page.waitForTimeout(400);
    await expect(page.locator('.dashboard-table__body')).toContainText('Deactivated account');
    await expect(page.locator('.dashboard-table__body')).not.toContainText('No data available');

    // Reactivate too (cleanup + a second real, independently-checkable action).
    const reactivateRes = await fetch(`${BASE}/auth/accounts/${userId}/reactivate`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(reactivateRes.success).toBe(true);

    await page.locator('.audit-search').fill('Reactivated account');
    await page.waitForTimeout(500);
    await page.reload();
    await page.getByRole('button', { name: 'Audit Trail', exact: true }).click();
    await page.waitForTimeout(1200);
    await page.locator('.audit-search').fill('Reactivated account');
    await page.waitForTimeout(400);
    await expect(page.locator('.dashboard-table__body')).toContainText('Reactivated account');
  });
});
