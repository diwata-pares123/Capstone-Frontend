// Phase 4: Testing Suite Gap #23 -- logout had zero E2E coverage despite
// login having its own flow test (login.spec.js). Drives the real Logout
// button + its confirm modal for a Pet Owner (SettingsPage) and a staff
// role (SidebarLayout), and checks the session is actually cleared
// afterward, not just that a modal closed.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test.describe('Logout flow', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

  test('a real Pet Owner can log out through Settings and the session is actually cleared', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'settings'));
    await page.reload();

    await page.locator('.settings-sidebar__logout').click();
    await expect(page.locator('.logout-modal')).toBeVisible();
    await page.locator('.logout-modal__btn--confirm').click();

    await expect.poll(async () => page.evaluate(() => localStorage.getItem('isAuthenticated'))).not.toBe('true');
    const accessToken = await page.evaluate(() => localStorage.getItem('access_token'));
    const refreshToken = await page.evaluate(() => localStorage.getItem('refresh_token'));
    const role = await page.evaluate(() => localStorage.getItem('role'));
    expect(accessToken).toBeFalsy();
    expect(refreshToken).toBeFalsy();
    expect(role).toBeFalsy();
  });
});

test.describe('Logout flow -- staff', () => {
  const authFile = path.join(__dirname, '.auth', 'businessOwner.json');
  test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

  test('a real Business Owner can log out through the sidebar and the session is actually cleared', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Business Owner test credential available -- set BUSINESS_OWNER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
    await page.reload();

    await page.locator('.sidebar-logout').click();
    await expect(page.locator('.logout-modal')).toBeVisible();
    await page.locator('.logout-modal__btn--confirm').click();

    await expect.poll(async () => page.evaluate(() => localStorage.getItem('isAuthenticated'))).not.toBe('true');
    const accessToken = await page.evaluate(() => localStorage.getItem('access_token'));
    const refreshToken = await page.evaluate(() => localStorage.getItem('refresh_token'));
    expect(accessToken).toBeFalsy();
    expect(refreshToken).toBeFalsy();
  });
});
