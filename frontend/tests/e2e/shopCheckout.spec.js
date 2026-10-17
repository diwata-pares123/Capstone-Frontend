// Phase 5: regression coverage for two real bugs found and fixed this
// session, both confirmed live by the user clicking through the real app.
//
// 1) CheckoutPage.jsx used to crash to a blank white page on EVERY shop
//    checkout -- a leftover "Payment Method" section (cash/GCash/card radio
//    + fake card-number/CVV fields, none of it ever wired to the backend)
//    still referenced removed state after a partial cleanup, throwing a
//    ReferenceError on render. Fully removed now; checkout is just
//    place-the-order, payment happens afterward via the real proof-upload
//    flow.
// 2) ShopPage.jsx fetched live stock with page_size: 50, which could miss
//    the 16 real-mapped demo items entirely now that the real catalog has
//    grown past 1,700 items -- so a genuinely 0-stock item displayed as
//    purchasable all the way through checkout before the backend's final
//    rejection (a jarring native alert()). Fixed: page_size: 2000, plus the
//    Shop page now actually disables "Add to Cart" and shows an "Out of
//    Stock" badge for any item at 0.
// 3) App.jsx's apiOrders (My Orders) only fetched once on login/page-load,
//    same bug already fixed for My Bookings -- a brand-new order never
//    appeared on My Orders until a manual reload, confirmed live. Fixed:
//    onPlaceOrder now calls the same refetchMyOrders() the login effect
//    uses, right after a real checkout succeeds.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REAL_ITEM_ID_BY_LOCAL_ID } from '../../src/data/shopData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('Checkout page renders without crashing and has no leftover Payment Method section', async ({ page }) => {
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));

  const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
  const item = (catalogRes.data || []).find((i) => i.stock_quantity > 0 && i.price > 0);
  await fetch(`${BASE}/shop/cart`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ item_id: item.item_id, quantity: 1 }),
  }).then((r) => r.json());

  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.evaluate(() => localStorage.setItem('currentView', 'cart'));
  await page.reload();
  await page.getByRole('button', { name: /checkout/i }).first().click({ timeout: 8000 });
  await page.waitForTimeout(1500);

  const bodyText = await page.locator('body').textContent();
  expect(bodyText.length).toBeGreaterThan(500); // not a blank/white page
  expect(bodyText).not.toContain('Payment Method');
  expect(bodyText).not.toContain('GCash Mobile Number');
  expect(bodyText).not.toContain('Card Number');
  expect(pageErrors).toEqual([]);
});

test('a real shop order shows up on My Orders immediately, with no manual reload', async ({ page }) => {
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));

  const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
  const item = (catalogRes.data || []).find((i) => i.stock_quantity > 0 && i.price > 0);
  await fetch(`${BASE}/shop/cart`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ item_id: item.item_id, quantity: 1 }),
  }).then((r) => r.json());

  await page.evaluate(() => localStorage.setItem('currentView', 'cart'));
  await page.reload();
  await page.getByRole('button', { name: /checkout/i }).first().click({ timeout: 8000 });

  // userPhone is seeded blank for the shared test account -- fill it so
  // isNonEmailFormValid() allows Place Order to be clicked at all.
  await page.locator('input[name="phone"]').fill('09171234567');
  await page.getByRole('button', { name: 'Place Order', exact: true }).click();
  await page.locator('.confirm-modal__btn--success').click();

  await expect(page.locator('.success-card__title')).toHaveText('Order Placed!', { timeout: 10000 });
  const orderId = await page.locator('.success-card__order-row strong').first().textContent();

  // Not a page reload -- this only passes if onPlaceOrder's live
  // refetchMyOrders() call actually works.
  await page.getByRole('button', { name: 'View My Orders' }).click();
  await expect(page.locator('.order-card', { hasText: orderId })).toBeVisible({ timeout: 8000 });
});

test.describe('Out-of-stock item is disabled on the Shop page', () => {
  const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

  test('a real zero-stock catalog item shows "Out of Stock" and Add to Cart is disabled', async ({ page }) => {
    // The real backend caches GET /shop/products for 60s (see the toPass
    // loop below), which alone eats most of Playwright's default 30s test
    // timeout -- raised so that cache wait has room to actually resolve.
    test.setTimeout(100000);
    test.skip(!fs.existsSync(boAuthFile), 'No Business Owner test credential available.');
    const boSession = JSON.parse(fs.readFileSync(boAuthFile, 'utf-8'));
    const boToken = boSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));

    // Target one of the 16 real items the Shop page's local demo catalog
    // actually maps to (the only ones its live-overlay effect reads at
    // all) -- pick whichever currently has the LOWEST stock, so depleting
    // it to exactly 0 is one fast checkout, not dozens.
    const realIds = new Set(Object.values(REAL_ITEM_ID_BY_LOCAL_ID));
    const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
    const candidates = (catalogRes.data || []).filter((i) => realIds.has(i.item_id) && i.stock_quantity > 0);
    expect(candidates.length).toBeGreaterThan(0);
    const target = candidates.reduce((min, i) => (i.stock_quantity < min.stock_quantity ? i : min));
    const originalStock = target.stock_quantity;

    try {
      await fetch(`${BASE}/shop/cart`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
        body: JSON.stringify({ item_id: target.item_id, quantity: originalStock }),
      }).then((r) => r.json());
      const checkoutRes = await fetch(`${BASE}/shop/checkout`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
        body: JSON.stringify({ delivery_method: 'pickup', confirmed: true }),
      }).then((r) => r.json());
      expect(checkoutRes.success).toBe(true);

      // GET /shop/products is cached 60s on the real backend (see the
      // comment in ShopPage.jsx), so the Shop page's live-stock overlay can
      // keep showing pre-checkout stock for up to a minute after this same
      // depletion -- confirmed live, not a frontend bug. Poll with reloads
      // instead of a single timed check so this test tolerates that cache
      // window instead of racing it.
      await page.evaluate(() => localStorage.setItem('currentView', 'shop'));
      const card = page.locator('.product-card', { hasText: target.name });
      await expect(async () => {
        await page.reload();
        await expect(card.locator('.product-card__badge--outofstock')).toBeVisible({ timeout: 3000 });
      }).toPass({ timeout: 70000, intervals: [3000] });
      await expect(card.locator('.product-card__btn')).toBeDisabled();
      await expect(card.locator('.product-card__btn')).toHaveText('Out of Stock');
    } finally {
      // Restore the shared catalog to its original stock level regardless
      // of pass/fail, so this test never permanently depletes real data.
      await fetch(`${BASE}/inventory/restock`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
        body: JSON.stringify({ item_id: target.item_id, quantity_added: originalStock, confirm_password: process.env.BUSINESS_OWNER_TEST_PASSWORD }),
      }).catch(() => {});
    }
  });
});
