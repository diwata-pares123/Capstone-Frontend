// GAP FIX: several views used the same `apiX || demoX` null-check both as
// a "haven't loaded yet" signal and a "show the local demo fallback"
// signal. For a real authenticated user, that meant the local/demo data
// (fake bookings, fake inventory items, etc.) briefly rendered as if real
// every time the view mounted, until the real fetch resolved -- then
// silently swapped out. Fixed by adding a dedicated `<name>Loading` flag per
// data source: while true, render a loading state (never the demo
// fallback); once settled, render the real data (including a correct empty
// state) if authenticated, or the demo fallback only when genuinely
// unauthenticated.
//
// These tests prove the fix, not just that the page still loads: the real
// network call is deliberately held open with page.route() so the loading
// window is long enough to observe, and the assertion during that window is
// that the KNOWN demo-only content (a fixed name no real account would ever
// have) is NOT visible -- a regression back to the old bug would make it
// reappear here.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function holdOpen(page, matcher) {
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  page.route(matcher, async (route) => {
    await held;
    await route.continue();
  });
  return () => release();
}

test.describe('Pet Owner: My Bookings loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

  test('shows a loading state, never the local demo booking, while the real fetch is in flight', async ({ page }) => {
    const release = holdOpen(page, (url) => url.toString().includes('/booking/my-bookings'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'bookings'));
    await page.reload();

    await expect(page.getByText(/loading your bookings/i)).toBeVisible({ timeout: 8000 });
    // "Irene Kim" / "Bath & Blow-Dry / Full Shave Only" is the first local
    // demo booking (src/data/dashboardData.js) -- must never render for a
    // real, authenticated account, loading or not.
    await expect(page.getByText('Irene Kim')).toHaveCount(0);

    release();
    await expect(page.getByText(/loading your bookings/i)).toHaveCount(0, { timeout: 10000 });
  });
});

test.describe('Front Desk: Inventory tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'frontDesk.json') });

  test('shows a loading state, never the local demo inventory, while the real fetch is in flight', async ({ page }) => {
    const release = holdOpen(page, (url) => url.toString().includes('/inventory?'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });

    await expect(page.getByText(/loading inventory/i)).toBeVisible({ timeout: 8000 });
    // "Dry Shampoo Powder" is the first item in the local demo catalog
    // (src/data/inventoryData.js) -- must never render for a real,
    // authenticated account, loading or not.
    await expect(page.getByText('Dry Shampoo Powder')).toHaveCount(0);

    release();
    await expect(page.getByText(/loading inventory/i)).toHaveCount(0, { timeout: 10000 });
  });
});
