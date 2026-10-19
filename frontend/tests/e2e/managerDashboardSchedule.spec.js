// Regression coverage for this pass's Manager Dashboard fixes: Today's
// Schedule can now be searched by pet/customer/staff name instead of only
// paging through 10 rows at a time, and the Alerts column is capped at 5
// with an explicit expand/collapse toggle instead of rendering every real
// low-stock/out-of-stock item at once and stretching the whole row taller
// than Today's Schedule next to it.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Dashboard: Today\'s Schedule search and capped Alerts', () => {
  test('searching Today\'s Schedule narrows real rows, and clearing it restores them', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.waitForTimeout(1500);

    const searchBox = page.locator('.manager-schedule-search');
    await expect(searchBox).toBeVisible();

    const scheduleTable = page.locator('.dashboard-card', { has: page.locator('.dashboard-card__title', { hasText: "Today's Schedule" }) }).locator('.dashboard-table__body');
    const originalRows = scheduleTable.locator('.dashboard-table__row');
    const originalCount = await originalRows.count();
    const hasRealRow = originalCount > 0 && !(await scheduleTable.textContent())?.includes('No data available');

    if (hasRealRow) {
      const firstPetName = (await originalRows.first().locator('td').nth(2).textContent())?.trim();
      await searchBox.fill(firstPetName);
      await page.waitForTimeout(400);
      await expect(scheduleTable).toContainText(firstPetName);
    }

    // A search term that can't match any real pet/customer/staff name
    // should land on the table's own real empty state, not a frozen stale list.
    await searchBox.fill('zzz-no-such-appointment-zzz');
    await page.waitForTimeout(400);
    await expect(scheduleTable).toContainText('No data available');

    await searchBox.fill('');
    await page.waitForTimeout(400);
    await expect(scheduleTable.locator('.dashboard-table__row')).toHaveCount(originalCount);
  });

  test('Alerts column caps at 5 with a working expand/collapse toggle', async ({ page }) => {
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.waitForTimeout(1500);

    const alertItems = page.locator('.manager-alert');
    const moreButton = page.locator('.manager-alerts-more');
    const initialCount = await alertItems.count();
    expect(initialCount).toBeLessThanOrEqual(5);

    if (await moreButton.count() === 0) {
      // Fewer than 6 real alerts right now -- nothing to expand, and the
      // toggle correctly doesn't render at all. Still a real, checkable claim.
      return;
    }

    const buttonText = (await moreButton.textContent())?.trim();
    expect(buttonText).toMatch(/^\+\d+ more alerts$/);
    const expectedTotal = initialCount + Number(buttonText.match(/\d+/)[0]);

    await moreButton.click();
    await page.waitForTimeout(300);
    await expect(alertItems).toHaveCount(expectedTotal);
    await expect(moreButton).toHaveText('Show fewer');

    await moreButton.click();
    await page.waitForTimeout(300);
    await expect(alertItems).toHaveCount(5);
  });
});
