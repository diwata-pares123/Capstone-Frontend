// GAP FIX: the 4 public "about this service" marketing pages (Pawlor/
// grooming, Pawtel/hotel, Pawcademy/training, VetConsultations) each had
// their own independently hardcoded pricing table -- a duplicate of the
// real GET /booking/pricing-catalog, the same source ServiceBookingPage.jsx
// already moved to. Worse than that earlier case: these pages had no fetch
// mechanism at all, so a backend price change would show stale numbers
// forever with nothing to catch it.
//
// The backend made this endpoint genuinely public (previously required a
// token -- confirmed live with a 401 before the fix) specifically because
// these 4 pages are reachable by fully anonymous, logged-out visitors
// (AuthGuard always renders its children regardless of auth state; it only
// intercepts clicks on data-require-auth elements). Each page now fetches
// the real catalog on load and overlays live prices onto the same
// hardcoded table, used only as a fallback if the fetch fails -- labels/
// structure stay page-owned, only the numeric prices become live.
import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:3000/api';
const FRONTEND = 'http://localhost:5173';

test.describe('Marketing pages fetch the real pricing catalog, as a fully anonymous visitor', () => {
  test('GET /booking/pricing-catalog is genuinely public -- no token required', async () => {
    const res = await fetch(`${BASE}/booking/pricing-catalog`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  test('Pawlor (Grooming) shows the real Dog Medium / Full Grooming price', async ({ browser }) => {
    const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`).then((r) => r.json());
    const realPrice = realCatalog.data.grooming.pricing_table['Dog Medium (7.01kg - 12kg)']['Full Grooming'];

    const context = await browser.newContext({ baseURL: FRONTEND }); // no storageState -- genuinely anonymous
    const page = await context.newPage();
    try {
      await page.goto('/');
      expect(await page.evaluate(() => localStorage.getItem('isAuthenticated'))).not.toBe('true');
      await page.evaluate(() => localStorage.setItem('currentView', 'pawlor'));
      await page.reload();
      await expect(page.getByText(`₱${realPrice.toLocaleString()}.00`).first()).toBeVisible({ timeout: 10000 });
    } finally {
      await context.close();
    }
  });

  test('Pawtel (Pet Hotel) shows the real Dog Medium / Weekday price', async ({ browser }) => {
    const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`).then((r) => r.json());
    const realPrice = realCatalog.data.boarding.pricing_table['Dog Medium (7.01kg - 12kg)'].Weekday;

    const context = await browser.newContext({ baseURL: FRONTEND });
    const page = await context.newPage();
    try {
      await page.goto('/');
      await page.evaluate(() => localStorage.setItem('currentView', 'pawtel'));
      await page.reload();
      await expect(page.getByText(`₱${realPrice.toLocaleString()}.00`).first()).toBeVisible({ timeout: 10000 });
    } finally {
      await context.close();
    }
  });

  test('Pawcademy (Training) shows the real Bundle price', async ({ browser }) => {
    const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`).then((r) => r.json());
    const realPrice = realCatalog.data.training.training_types.bundle;

    const context = await browser.newContext({ baseURL: FRONTEND });
    const page = await context.newPage();
    try {
      await page.goto('/');
      await page.evaluate(() => localStorage.setItem('currentView', 'pawcademy'));
      await page.reload();
      await expect(page.getByText(`₱${realPrice.toLocaleString()}.00`).first()).toBeVisible({ timeout: 10000 });
    } finally {
      await context.close();
    }
  });

  test('Vet Consultations shows the real Medication base price', async ({ browser }) => {
    const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`).then((r) => r.json());
    const realPrice = realCatalog.data.vet_consultations.add_ons.medication;

    const context = await browser.newContext({ baseURL: FRONTEND });
    const page = await context.newPage();
    try {
      await page.goto('/');
      await page.evaluate(() => localStorage.setItem('currentView', 'vet'));
      await page.reload();
      await expect(page.getByText(`₱${realPrice.toLocaleString()}-1,500`).first()).toBeVisible({ timeout: 10000 });
    } finally {
      await context.close();
    }
  });

  test('if the catalog fetch fails, Pawlor falls back to its hardcoded table instead of breaking', async ({ browser }) => {
    const context = await browser.newContext({ baseURL: FRONTEND });
    const page = await context.newPage();
    try {
      await page.route('**/booking/pricing-catalog', (route) => route.abort());
      await page.goto('/');
      await page.evaluate(() => localStorage.setItem('currentView', 'pawlor'));
      await page.reload();
      await expect(page.getByText('₱700.00').first()).toBeVisible({ timeout: 10000 });
    } finally {
      await context.close();
    }
  });
});
