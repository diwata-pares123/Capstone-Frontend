import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'attendant.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test('Attendant/Groomer dashboard prompts staff to send live updates without a task checkbox', async ({ page }) => {
  test.skip(!fs.existsSync(authFile), 'No Attendant/Groomer test credential available -- set ATTENDANT_TEST_EMAIL/PASSWORD.');

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await page.reload();

  const liveUpdateTasks = page.locator('.dashboard-card').filter({ hasText: 'Live Update Tasks' });
  await expect(liveUpdateTasks).toBeVisible();
  await expect(liveUpdateTasks.locator('input[type="checkbox"]')).toHaveCount(0);
});
