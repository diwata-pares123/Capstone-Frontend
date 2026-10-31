// Regression suite for the 2026-11-01 handoff fixes (Manager/Business Owner
// view + Attendant Inventory). Each test targets one specific, confirmed
// code change made this round:
//   - ManagerView.jsx: Accounts tab no longer excludes Business Owner
//   - AttendantInventoryView.jsx: "Request refill" now calls the real
//     PATCH /supplies/water instead of only flipping local state
//   - operationsStore.js / promotionsService.js / promotionsStore.js /
//     LandingPage.jsx / ManagerPromotionsPage.jsx / OwnerApprovalsPage.jsx /
//     ManagerView.jsx: promotion approval now runs through the real backend
//     (approval_status/review_reason/decided_by/decided_at/submitted_at)
//     instead of a local-only approvals layer
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const FRONTEND = 'http://localhost:5173';
const AUTH_DIR = path.join(__dirname, '.auth');

function readToken(name) {
  const session = JSON.parse(fs.readFileSync(path.join(AUTH_DIR, `${name}.json`), 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}
const authPath = (name) => path.join(AUTH_DIR, `${name}.json`);
const hasAuth = (name) => fs.existsSync(authPath(name));

// ── Item 1: Accounts tab works for Business Owner ──
test('Business Owner can open Accounts and see the real account list', async ({ browser }) => {
  test.skip(!hasAuth('businessOwner'), 'Business Owner test credentials not available.');
  const context = await browser.newContext({ storageState: authPath('businessOwner') });
  const page = await context.newPage();
  try {
    await page.goto(FRONTEND + '/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();

    const accountsBtn = page.getByRole('button', { name: 'Accounts', exact: true });
    await expect(accountsBtn).toBeVisible({ timeout: 20000 });
    await accountsBtn.click();

    // Real GET /auth/accounts data, not an empty/blocked page.
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 });
  } finally {
    await context.close();
  }
});

// ── Item 2: "Request refill" calls the real water endpoint ──
test('Attendant Inventory "Request refill" fires a real positive PATCH /supplies/water', async ({ browser }) => {
  test.skip(!hasAuth('attendant2'), 'Attendant (specialization: attendant) test credentials not available.');
  const attendantToken = readToken('attendant2');
  // Deliberately create a deficit first -- the refill button only fires a
  // real change when capacity - stock > 0, so this can't assume the shared
  // test account already has room (a prior manual check may have already
  // topped it off to full).
  await fetch(`${BASE}/supplies/water`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${attendantToken}` },
    body: JSON.stringify({ change: -5, note: 'Regression test setup: force a deficit' }),
  });
  const context = await browser.newContext({ storageState: authPath('attendant2') });
  const page = await context.newPage();
  const patchBodies = [];
  page.on('request', (req) => {
    if (req.url().includes('/supplies/water') && req.method() === 'PATCH') patchBodies.push(req.postData());
  });
  try {
    await page.goto(FRONTEND + '/');
    await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
    await page.reload();
    await page.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
    await page.waitForTimeout(1500);

    const refillBtn = page.getByRole('button', { name: /Request refill/i });
    await expect(refillBtn).toBeVisible({ timeout: 10000 });
    // A stable handle to this exact button, since its own accessible name
    // changes to "Refill requested" after the click.
    const refillBtnHandle = await refillBtn.elementHandle();
    await refillBtn.click();
    await page.waitForTimeout(1500);

    expect(patchBodies.length).toBeGreaterThan(0);
    const body = JSON.parse(patchBodies[0]);
    expect(body.change).toBeGreaterThan(0);
    expect(body.note).toMatch(/refill/i);

    // Button reflects the request locally too (not just the network call).
    expect(await refillBtnHandle.textContent()).toMatch(/Refill requested/i);
  } finally {
    await context.close();
  }
});

// ── Item 3: real promotion approval workflow, end to end ──
test('Manager creates a pending promotion, Business Owner approves it, and it reaches the public landing page', async ({ browser }) => {
  test.setTimeout(90000);
  test.skip(!hasAuth('manager') || !hasAuth('businessOwner'), 'Manager / Business Owner test credentials not available.');
  const mgrToken = readToken('manager');
  const boToken = readToken('businessOwner');
  const heading = `QA Promo Approval ${Date.now()}`;

  const created = await fetch(`${BASE}/promotions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${mgrToken}` },
    body: JSON.stringify({ heading, text: 'Regression test promo.', btnText: 'Go', image: '', alt: '', services: [], requiresAuth: false }),
  }).then((r) => r.json());
  expect(created.success).toBe(true);
  expect(created.data.approval_status).toBe('pending');
  const promotionId = created.data.promotion_id;

  try {
    // Not yet public while pending.
    const publicBefore = await fetch(`${BASE}/promotions`).then((r) => r.json());
    expect(publicBefore.data.some((p) => p.promotion_id === promotionId)).toBe(false);

    // Business Owner sees and approves it through the real UI.
    const boContext = await browser.newContext({ storageState: authPath('businessOwner') });
    const boPage = await boContext.newPage();
    try {
      await boPage.goto(FRONTEND + '/');
      await boPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await boPage.reload();
      await boPage.getByRole('button', { name: /^Approvals/ }).click({ timeout: 20000 });

      const item = boPage.locator('.approvals__item', { hasText: heading });
      await expect(item).toBeVisible({ timeout: 15000 });
      await item.getByRole('button', { name: 'Approve' }).click();
      // Stays in the list (it's a history view, not just a pending queue),
      // but its own action buttons and pending styling drop once decided.
      await expect(item.getByRole('button', { name: 'Approve' })).toHaveCount(0, { timeout: 10000 });
      await expect(item).not.toHaveClass(/approvals__item--pending/);
    } finally {
      await boContext.close();
    }

    // Ground truth, then the real public-facing effect -- the landing page.
    await expect(async () => {
      const publicAfter = await fetch(`${BASE}/promotions`).then((r) => r.json());
      const match = publicAfter.data.find((p) => p.promotion_id === promotionId);
      expect(match).toBeTruthy();
      expect(match.approval_status).toBe('approved');
      expect(match.decided_by).toBeTruthy();
    }).toPass({ timeout: 10000 });

    const landingContext = await browser.newContext();
    const landingPage = await landingContext.newPage();
    try {
      await landingPage.goto(FRONTEND + '/');
      await landingPage.evaluate(() => localStorage.setItem('currentView', 'landing'));
      await landingPage.reload();
      await expect(landingPage.locator('.landing-promo__heading', { hasText: heading }).first()).toBeVisible({ timeout: 15000 });
    } finally {
      await landingContext.close();
    }
  } finally {
    await fetch(`${BASE}/promotions/${promotionId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${mgrToken}` } }).catch(() => {});
  }
});

// ── Item 3b: rejecting a pending promotion records a reason and keeps it off the public list ──
test('Business Owner can reject a pending promotion with a reason, and it never reaches the public list', async ({ browser }) => {
  test.setTimeout(60000);
  test.skip(!hasAuth('manager') || !hasAuth('businessOwner'), 'Manager / Business Owner test credentials not available.');
  const mgrToken = readToken('manager');
  const boToken = readToken('businessOwner');
  const heading = `QA Promo Rejection ${Date.now()}`;

  const created = await fetch(`${BASE}/promotions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${mgrToken}` },
    body: JSON.stringify({ heading, text: 'Regression test promo (rejection path).', btnText: 'Go', image: '', alt: '', services: [], requiresAuth: false }),
  }).then((r) => r.json());
  const promotionId = created.data.promotion_id;

  try {
    const boContext = await browser.newContext({ storageState: authPath('businessOwner') });
    const boPage = await boContext.newPage();
    try {
      await boPage.goto(FRONTEND + '/');
      await boPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await boPage.reload();
      await boPage.getByRole('button', { name: /^Approvals/ }).click({ timeout: 20000 });

      const item = boPage.locator('.approvals__item', { hasText: heading });
      await expect(item).toBeVisible({ timeout: 15000 });
      await item.locator('input[placeholder="Reason (if rejecting)"]').fill('Does not match current branding.');
      await item.getByRole('button', { name: 'Reject' }).click();
      await expect(item.getByRole('button', { name: 'Reject' })).toHaveCount(0, { timeout: 10000 });
    } finally {
      await boContext.close();
    }

    const check = await fetch(`${BASE}/promotions/all`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
    const match = check.data.find((p) => p.promotion_id === promotionId);
    expect(match.approval_status).toBe('rejected');
    expect(match.review_reason).toMatch(/branding/i);

    const publicList = await fetch(`${BASE}/promotions`).then((r) => r.json());
    expect(publicList.data.some((p) => p.promotion_id === promotionId)).toBe(false);
  } finally {
    await fetch(`${BASE}/promotions/${promotionId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${mgrToken}` } }).catch(() => {});
  }
});
