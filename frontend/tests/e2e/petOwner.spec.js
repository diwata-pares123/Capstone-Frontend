// Phase 3: proves the harness itself works -- opens the real app with a
// real Pet Owner session already injected, no flow assertions yet (that's
// Phase 4). Just confirms the app treats the session as authenticated.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('opens the app already logged in as a real Pet Owner', async ({ page }) => {
  await page.goto('/');
  const isAuthenticated = await page.evaluate(() => localStorage.getItem('isAuthenticated'));
  const role = await page.evaluate(() => localStorage.getItem('role'));
  expect(isAuthenticated).toBe('true');
  expect(role).toBe('pet_owner');
});
