// Shared by the 4 staff-role placeholder specs (businessOwner/manager/
// frontDesk/attendant.spec.js) -- each needs a real existing staff login
// that self-signup can no longer create (see global-setup.js), so each
// skips itself with a clear reason when its storageState file wasn't
// produced, instead of failing or being silently absent from the report.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';

export function defineStaffRoleSpec({ key, expectedRole, authFile, envHint }) {
  test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

  test(`opens the app already logged in as a real ${key}`, async ({ page }) => {
    test.skip(!fs.existsSync(authFile), `No ${key} test credential available -- set ${envHint} to run this.`);
    await page.goto('/');
    const isAuthenticated = await page.evaluate(() => localStorage.getItem('isAuthenticated'));
    const role = await page.evaluate(() => localStorage.getItem('role'));
    expect(isAuthenticated).toBe('true');
    expect(role).toBe(expectedRole);
  });
}
