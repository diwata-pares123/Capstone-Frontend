// New feature (manager/business-owner revisions, reconciled this pass):
// Settings -> Business tab used to be a static placeholder with no input
// fields and no save action at all -- confirmed as a documented "No feature
// yet" gap (no backend endpoint exists for it either, same as before). Now
// a real edit/save form, same read/edit pattern as the existing User
// Information tab, persisted in localStorage (businessSettingsStore) since
// there's still no backend endpoint for it. Only reachable for the Business
// Owner (showBusinessTab={isOwner} in ManagerView.jsx) -- Manager never
// sees this tab at all.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(boAuthFile) ? boAuthFile : undefined });

test('Business Owner can edit and save real Business settings, and it survives a reload', async ({ page }) => {
  test.skip(!fs.existsSync(boAuthFile), 'No Business Owner test credential available.');

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
  await page.reload();
  await page.getByRole('button', { name: 'Settings', exact: true }).click({ timeout: 15000 });
  await page.getByRole('button', { name: 'Business', exact: true }).click({ timeout: 10000 });

  // Starts read-only -- no inputs until Edit is clicked.
  await expect(page.getByRole('heading', { name: 'Business' })).toBeVisible();
  await expect(page.getByLabel('Branch Name')).toHaveCount(0);

  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  const uniqueName = `E2E Registered Business Name ${Date.now()}`;
  const nameField = page.getByLabel('Registered Business Name');
  await nameField.fill(uniqueName);
  await page.getByRole('button', { name: 'Save Changes', exact: true }).click();

  // Back to read-only, showing the real saved value.
  await expect(page.getByLabel('Registered Business Name')).toHaveCount(0);
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Real persistence: survives a full reload, not just component state.
  await page.reload();
  await page.getByRole('button', { name: 'Settings', exact: true }).click({ timeout: 15000 });
  await page.getByRole('button', { name: 'Business', exact: true }).click({ timeout: 10000 });
  await expect(page.getByText(uniqueName)).toBeVisible();
});

test('Manager never sees the Business settings tab at all', async ({ browser }) => {
  test.skip(!fs.existsSync(mgrAuthFile), 'No Manager test credential available.');
  const context = await browser.newContext({ storageState: mgrAuthFile });
  const page = await context.newPage();
  try {
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Settings', exact: true }).click({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'Business', exact: true })).toHaveCount(0);
  } finally {
    await context.close();
  }
});
