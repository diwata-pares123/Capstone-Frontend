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

// GAP FIX, this session: FrontdeskView's petList/clientBookings and
// WaiversPage's waivers shared the same `apiX || demoX`-flavored bug --
// demo content rendering before the real fetch resolves. petList's own
// fix (`petList || []` at its one real consumer) has no dedicated loading
// message of its own, unlike Inventory/My Bookings above -- so this test
// checks only the real claim that fix makes (the demo pet never renders),
// not a loading message that doesn't exist for this one.
test.describe('Front Desk: Pet Profiles tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'frontDesk.json') });

  test('never shows the local demo pet while the real fetch is in flight', async ({ page }) => {
    const release = holdOpen(page, (url) => url.toString().includes('/qr-tracking/core/pets/all'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.getByRole('button', { name: 'Pet Profiles' }).click({ timeout: 20000 });

    // "Bella" is the first pet in the local demo catalog (src/data/petData.js)
    // -- must never render for a real, authenticated account, loading or not.
    await expect(page.getByText('Bella')).toHaveCount(0);

    release();
    await page.waitForTimeout(500);
    await expect(page.getByText('Bella')).toHaveCount(0);
  });
});

// Same fix, same underlying endpoint and demo signal as Front Desk's own
// Pet Profiles tab above -- ManagerView.jsx's `pets` state had the exact
// same bug (token ? null : demoPets, consumed as pets.map(...) with no
// loading flag of its own).
test.describe('Manager: Pet Profiles tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'manager.json') });

  test('never shows the local demo pet while the real fetch is in flight', async ({ page }) => {
    const release = holdOpen(page, (url) => url.toString().includes('/qr-tracking/core/pets/all'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Pet Profiles' }).click({ timeout: 20000 });

    await expect(page.getByText('Bella')).toHaveCount(0);

    release();
    await page.waitForTimeout(500);
    await expect(page.getByText('Bella')).toHaveCount(0);
  });
});

// FrontdeskView's clientBookings has the same `|| []`-at-the-consumer
// shape as petList above -- no dedicated loading message of its own, so
// this checks only the real claim the fix makes. listAllBookings pages
// through up to 20 real pages of 500 sequentially (1,477+ real bookings
// at last count), so this can genuinely take a while -- generous timeout
// from the start, same lesson learned from the Waivers test below.
test.describe('Front Desk: Client Bookings tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'frontDesk.json') });

  test('never shows the local demo booking while the real fetch is in flight', async ({ page }) => {
    test.setTimeout(60000);
    const release = holdOpen(page, (url) => url.toString().includes('/booking/manage/list'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.getByRole('button', { name: 'Client Bookings' }).click({ timeout: 20000 });

    // "Irene Kim" is the first booking's customer in the local demo data
    // (src/data/dashboardData.js) -- must never render for a real,
    // authenticated account, loading or not.
    await expect(page.getByText('Irene Kim')).toHaveCount(0);

    release();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Irene Kim')).toHaveCount(0);
  });
});

// Manager/BO's own Client Bookings tab is powered by the separate
// useClientBookings hook (src/hooks/useClientBookings.js), the second of
// two independent copies of this exact bug -- same listAllBookings call,
// same demo signal, fixed the same way (null while loading, guarded back
// to [] for every consumer so the hook's own external contract doesn't
// change).
test.describe('Manager: Client Bookings tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'manager.json') });

  test('never shows the local demo booking while the real fetch is in flight', async ({ page }) => {
    test.setTimeout(60000);
    const release = holdOpen(page, (url) => url.toString().includes('/booking/manage/list'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Client Bookings' }).click({ timeout: 20000 });

    await expect(page.getByText('Irene Kim')).toHaveCount(0);

    release();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Irene Kim')).toHaveCount(0);
  });
});

// WaiversPage.jsx is shared between FrontdeskView and ManagerView -- this
// exercises it via Front Desk, matching waiverReview.spec.js's own existing
// navigation path for this exact page.
test.describe('Front Desk: Waivers tab loading state', () => {
  test.use({ storageState: path.join(__dirname, '.auth', 'frontDesk.json') });

  test('shows "Loading waivers…" instead of a misleading "No waivers to show" while the real fetch is in flight', async ({ page }) => {
    test.setTimeout(60000);
    const release = holdOpen(page, (url) => url.toString().includes('/booking/waivers'));

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.getByRole('button', { name: 'Waivers', exact: true }).click({ timeout: 20000 });

    await expect(page.getByText('Loading waivers…')).toBeVisible({ timeout: 8000 });
    await expect(page.getByText('No waivers to show.')).toHaveCount(0);

    release();
    // GAP FOUND via this test: the real GET /booking/waivers?pageSize=200
    // call's response time against this session's own accumulated real
    // waiver volume varies a lot under concurrent load (a clean, uncontended
    // direct call measured ~6.3s; under heavier load this run intermittently
    // took well over 20s) -- generous headroom here is a real, variable
    // backend cost, not a hang. Same class of fix as kennel-checkout.spec.ts's
    // own 90000ms bump for a heavy real chain "under sustained full-suite load".
    await expect(page.getByText('Loading waivers…')).toHaveCount(0, { timeout: 45000 });
  });
});
