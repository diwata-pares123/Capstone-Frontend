// Phase 8: the complete real shop order journey in one continuous test --
// order -> pay (upload real proof) -> Front Desk approves -> revenue
// reflects the full amount in the right category -> order shows as paid
// back on the Pet Owner's own My Orders.
//
// Mirrors fullBookingLifecycle.spec.js's structure for the shop side of the
// app -- same reasoning: each step is already proven in isolation elsewhere
// (shopCheckout.spec.js: checkout works, order refetches live; payments
// integration tests: proof upload/approval; bookingPricing.spec.js's
// revenue test: shop order revenue counts at approval) but nothing chains
// all of them together for one real order, so a bug in the INTERACTION
// between steps wouldn't be caught by any single existing file.
//
// NOTE: can't import src/services/*.js here -- see petOwnerBooking.spec.js's
// header comment for why. Plain fetch calls to the same real endpoints
// instead, same as every other spec file in this suite.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { REAL_ITEM_ID_BY_LOCAL_ID } from '../../src/data/shopData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
// The Shop is a deliberately curated 16-product catalog (shopData.js), each
// hand-mapped to one specific real backend item_id -- cart sync in App.jsx
// only recognizes those 16 by design (LOCAL_ID_BY_REAL_ITEM_ID), since the
// Shop was never meant to dynamically browse the whole live inventory. This
// test used to grab the first in-stock/priced item from the ENTIRE catalog,
// which can land on an unrelated test-seeded SKU (e.g. "FE Integration POS
// Item") that was never meant to appear in the Shop at all -- the cart page
// then correctly shows it as empty, which looked like a bug but wasn't one.
const REAL_CATALOG_ITEM_IDS = new Set(Object.values(REAL_ITEM_ID_BY_LOCAL_ID));

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

async function getCurrentMonthRevenueByCategory(boToken) {
  const now = new Date();
  const res = await fetch(`${BASE}/dashboard/executive`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
    body: JSON.stringify({ month: now.getMonth() + 1, year: now.getFullYear() }),
  }).then((r) => r.json());
  const byCategory = {};
  (res.revenue_breakdown || []).forEach((row) => { byCategory[row.category] = row.amount; });
  return byCategory;
}

test.describe('The complete real shop order journey: order, pay, approve, revenue', () => {
  const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

  test('a real order placed, paid, and approved through the real UI reflects correctly in revenue and on My Orders', async ({ page }) => {
    test.setTimeout(60000);
    test.skip(!existsSync(boAuthFile) || !existsSync(fdAuthFile), 'Business Owner / Front Desk test credentials not available.');

    const boSession = JSON.parse(readFileSync(boAuthFile, 'utf-8'));
    const boToken = boSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
    const fdSession = JSON.parse(readFileSync(fdAuthFile, 'utf-8'));
    const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    await page.goto('/');
    const poToken = await page.evaluate(() => localStorage.getItem('access_token'));

    const categoryBefore = await getCurrentMonthRevenueByCategory(boToken);

    // ── 1. Pet Owner places a real order through the real checkout UI ──
    const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
    const item = catalogRes.data.find((i) => REAL_CATALOG_ITEM_IDS.has(i.item_id) && i.stock_quantity > 0 && i.price > 0);
    await fetch(`${BASE}/shop/cart`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ item_id: item.item_id, quantity: 1 }),
    });

    await page.evaluate(() => localStorage.setItem('currentView', 'cart'));
    await page.reload();
    await page.getByRole('button', { name: /checkout/i }).first().click({ timeout: 8000 });
    await page.locator('input[name="phone"]').fill('09171234567');
    await page.getByRole('button', { name: 'Place Order', exact: true }).click();
    await page.locator('.confirm-modal__btn--success').click();
    await expect(page.locator('.success-card__title')).toHaveText('Order Placed!', { timeout: 10000 });
    const orderId = await page.locator('.success-card__order-row strong').first().textContent();

    // ── 2. Pet Owner uploads real payment proof, through the real UI --
    //       no amount field, the real order total is used automatically ──
    await page.getByRole('button', { name: 'View My Orders' }).click();
    const card = page.locator('.order-card', { hasText: orderId });
    await expect(card).toBeVisible({ timeout: 8000 });
    await expect(card.getByText('Amount Paid')).toHaveCount(0);
    await card.getByRole('button', { name: 'Upload Payment Proof' }).click();
    await page.locator('#payment-proof-reference-number').fill(`SHOPJOURNEY-${Date.now()}`);
    await page.locator('#payment-proof-image').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));
    await page.waitForTimeout(500); // compressImage is async
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(card.getByText('Payment Pending Review')).toBeVisible({ timeout: 10000 });

    // ── 3. Front Desk approves it ──
    const proofsRes = await fetch(`${BASE}/payments/queue?page_size=50`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
    const proof = proofsRes.data.find((p) => p.reference_type === 'order' && p.reference_id === orderId);
    expect(proof).toBeTruthy();
    const approveRes = await fetch(`${BASE}/payments/${proof.proof_id}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ confirmed: true }),
    }).then((r) => r.json());
    expect(approveRes.success).toBe(true);

    // ── 4. Revenue reflects the real order total, in the "shop" category ──
    await expect(async () => {
      const categoryAfter = await getCurrentMonthRevenueByCategory(boToken);
      expect(categoryAfter.shop ?? 0).toBeGreaterThanOrEqual((categoryBefore.shop ?? 0) + item.price);
    }).toPass({ timeout: 15000 });

    // ── 5. Back on the Pet Owner's own UI: the order now shows as paid,
    //       no manual reload required to reach this card in the first
    //       place (already proven live, re-confirmed here) ──
    await page.reload();
    await page.waitForTimeout(2000);
    await expect(page.locator('.order-card', { hasText: orderId }).getByText('Payment Confirmed')).toBeVisible({ timeout: 8000 });
  });
});
