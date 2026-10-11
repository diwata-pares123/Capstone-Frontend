// Phase 4: Manager's real account management flow, driven through the
// actual UI -- Add Account form (with its own ConfirmModal gate), then
// Deactivate/Reactivate (also ConfirmModal-gated). Verified against the
// real backend afterward, not just the on-screen state.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test('Manager can create, deactivate, and reactivate a real staff account through the UI', async ({ page }) => {
  test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
  await page.reload();
  const managerToken = await page.evaluate(() => localStorage.getItem('access_token'));

  await page.getByRole('button', { name: 'Accounts', exact: true }).click();
  await page.getByRole('button', { name: '+ Add Account' }).click();

  const email = `e2e-manager-newstaff-${Date.now()}@mailinator.com`;
  await page.locator('#acc-name').fill('E2E New Frontdesk');
  await page.locator('#acc-email').fill(email);
  await page.locator('#acc-password').fill('TestPass123!');
  await page.locator('#acc-confirm').fill('TestPass123!');

  // Role is a custom dropdown (no native <select>) -- "Frontdesk" is a real
  // option, this instance hides the placeholder entirely (hidePlaceholderOption),
  // so every listed option is a real choice, unlike the Add-Pet form's breed/sex.
  await page.locator('.accounts-field', { hasText: 'Role' }).locator('.custom-select__trigger').click();
  await page.locator('.custom-select__option', { hasText: 'Frontdesk' }).click();

  await page.getByRole('button', { name: 'Add Account', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Add Account', exact: true }).click();

  const row = page.locator('tr', { hasText: email });
  await expect(row).toBeVisible({ timeout: 10000 });
  await expect(row.getByText('Frontdesk', { exact: true })).toBeVisible();

  // Deactivate
  await row.getByRole('button', { name: 'Deactivate', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Deactivate', exact: true }).click();
  await expect(row.getByRole('button', { name: 'Reactivate', exact: true })).toBeVisible({ timeout: 10000 });

  // Reactivate
  await row.getByRole('button', { name: 'Reactivate', exact: true }).click();
  await page.locator('.confirm-modal').getByRole('button', { name: 'Reactivate', exact: true }).click();
  await expect(row.getByRole('button', { name: 'Deactivate', exact: true })).toBeVisible({ timeout: 10000 });

  // Ground truth against the real backend.
  await expect(async () => {
    const res = await fetch(`http://localhost:3000/api/auth/accounts?search=${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${managerToken}` },
    }).then((r) => r.json());
    expect(res.success).toBe(true);
    const account = res.data.find((a) => a.email === email);
    expect(account).toBeTruthy();
    expect(account.role_id).toBe(2);
    expect(account.is_active).toBe(true);
  }).toPass({ timeout: 10000 });
});
