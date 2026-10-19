// New test case, not a bug fix: Manager Promotions' real create/edit/delete
// (GET /promotions is public, used by the landing page; POST/PATCH/DELETE
// are Business Owner/Manager-only) was already confirmed working at the
// integration tier (promotions.test.cjs) but had never been driven through
// the real UI end-to-end. Closes that test-coverage gap -- the feature
// itself was already real and working before this file existed.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Promotions: real create, edit, and delete through the UI', () => {
  test('a promotion created, edited, and deleted through the real UI is reflected on the public endpoint at every step', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    const heading = `E2E Promo ${Date.now()}`;
    const updatedHeading = `${heading} (Updated)`;

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Promotions', exact: true }).click();
    await page.waitForTimeout(1000);

    // Create
    await page.getByRole('button', { name: '+ Add Promotion' }).click();
    await page.locator('#promo-heading').fill(heading);
    await page.locator('#promo-text').fill('A real promotion created end-to-end by an automated test.');
    await page.locator('#promo-btn-text').fill('Learn More');
    await page.locator('.promo-form__save').click();
    await page.locator('.promo-modal__btn--confirm').click();

    const card = page.locator('.promo-card', { hasText: heading });
    await expect(card).toBeVisible({ timeout: 8000 });

    await expect(async () => {
      const list = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(list.data.some((p) => p.heading === heading)).toBe(true);
    }).toPass({ timeout: 8000 });

    // Edit
    await card.getByRole('button', { name: 'Edit', exact: true }).click();
    await page.locator('#promo-heading').fill(updatedHeading);
    await page.locator('.promo-form__save').click();
    await page.locator('.promo-modal__btn--confirm').click();

    const updatedCard = page.locator('.promo-card', { hasText: updatedHeading });
    await expect(updatedCard).toBeVisible({ timeout: 8000 });
    // Exactly one card should carry the updated heading -- the old exact
    // (non-"(Updated)") heading is checked against the real backend below,
    // since `heading` is itself a text substring of `updatedHeading`.
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toHaveCount(1);

    await expect(async () => {
      const list = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(list.data.some((p) => p.heading === updatedHeading)).toBe(true);
      expect(list.data.some((p) => p.heading === heading)).toBe(false);
    }).toPass({ timeout: 8000 });

    // Delete -- no confirm modal in this flow (confirmed in source).
    await updatedCard.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toHaveCount(0, { timeout: 8000 });

    await expect(async () => {
      const list = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(list.data.some((p) => p.heading === updatedHeading)).toBe(false);
    }).toPass({ timeout: 8000 });
  });
});
