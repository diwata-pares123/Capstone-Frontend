// Cash Tally (Front Desk records cash payments + counts the drawer at
// closing; Manager/Business Owner review it) was fully built but entirely
// local-only (cashTransactionStore/cashTallyStore) -- a payment recorded or
// a drawer count submitted on one browser was invisible to Manager/BO's
// review on any other device. Real POST/GET /billing/cash-tally/
// transactions, POST .../submit, PATCH .../:id/review and GET .../list are
// now wired in. Confirmed live before wiring: canRecord/canReview match the
// real role gates exactly (Front Desk 201 on record/submit, 403 on review
// even of its own tally; Manager/BO 403 on record/submit, 200 on review).
//
// There is no delete endpoint for either resource, so this test leaves a
// small, clearly-labeled permanent footprint on a real day's cash tally --
// one ₱1 "Other" transaction and a drawer count that balances exactly
// (counted = opening float + real day's cash in), so it reads as a clean,
// zero-variance day rather than a confusing fake discrepancy. The native
// date input is capped at today (max={today}), so there's no way to push
// this onto a harmless far-future date the way other tests in this suite
// do. Confirmed live: once a day's tally is reviewed, re-submitting it is a
// real 409 ("already been reviewed") -- so re-running this test on the same
// calendar day it already ran (e.g. the required stability re-run) would
// fail on day one's already-reviewed date. Picking the first unreviewed day
// at or before today, walking backward as needed, makes every run target a
// fresh date regardless of what earlier runs already did.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

const isoDaysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

test('Front Desk records a real cash payment and drawer count through the UI; a separate Manager session reviews it, and a fresh Front Desk session shows it reviewed', async ({ browser }) => {
  test.setTimeout(60000);
  test.skip(!fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile), 'Front Desk / Manager test credentials not available.');

  const fdToken = readToken(fdAuthFile);
  const reference = `E2E-cash-${Date.now()}`;

  const listRes = await fetch(`${BASE}/billing/cash-tally/list`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  const reviewedDates = new Set(listRes.data.filter((t) => t.reviewed).map((t) => t.tally_date));
  let targetDate = null;
  for (let i = 0; i < 14; i += 1) {
    const candidate = isoDaysAgo(i);
    if (!reviewedDates.has(candidate)) { targetDate = candidate; break; }
  }
  expect(targetDate, 'an unreviewed date within the last 14 days').toBeTruthy();

  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 15000 });
    await fdPage.getByRole('button', { name: 'Cash Tally', exact: true }).click({ timeout: 10000 });
    await fdPage.waitForTimeout(800);
    await fdPage.locator('.cash-tally__date input[type="date"]').fill(targetDate);
    await fdPage.waitForTimeout(500);

    const paymentsCard = fdPage.locator('.dashboard-card', { hasText: 'Cash Payments Received' });
    await paymentsCard.locator('input[type="number"]').first().fill('1');
    await paymentsCard.locator('input[type="text"]').nth(0).fill(reference); // Reference
    await paymentsCard.locator('input[type="text"]').nth(1).fill('E2E Test'); // Customer
    await paymentsCard.getByRole('button', { name: 'Record Cash Payment' }).click();

    const txRow = paymentsCard.locator('tr.dashboard-table__row', { hasText: reference });
    await expect(txRow).toBeVisible({ timeout: 10000 });

    // Ground truth + the real day total (server-side expected_cash will be
    // opening_float + this), so the drawer count below balances exactly.
    let dayCashIn;
    await expect(async () => {
      const res = await fetch(`${BASE}/billing/cash-tally/transactions?date=${targetDate}`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = res.data.find((t) => t.reference === reference);
      expect(match).toBeTruthy();
      dayCashIn = res.data.reduce((s, t) => s + Number(t.amount || 0), 0);
    }).toPass({ timeout: 10000 });

    const drawerCard = fdPage.locator('.dashboard-card', { hasText: 'Drawer Count' });
    await drawerCard.locator('input[type="number"]').nth(0).fill('0'); // Opening float
    await drawerCard.locator('input[type="number"]').nth(1).fill(String(dayCashIn)); // Counted cash, balanced
    await drawerCard.locator('textarea').fill(`${reference} -- balanced, safe to ignore.`);
    await drawerCard.getByRole('button', { name: /Submit Count|Update Count/ }).click();
    // GAP FIX: a bare getByText('Balanced') is a strict-mode violation --
    // it also matches this test's own notes textarea, whose text literally
    // contains "balanced" as a case-insensitive substring ("...safe to
    // ignore."). The real variance status renders via StatusBadge.jsx's
    // .status-badge class (confirmed in CashTallyPage.jsx) -- scope to that.
    await expect(drawerCard.locator('.status-badge', { hasText: 'Balanced' })).toBeVisible({ timeout: 10000 });

    let tallyId;
    await expect(async () => {
      const res = await fetch(`${BASE}/billing/cash-tally/list`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = res.data.find((t) => t.tally_date === targetDate);
      expect(match).toBeTruthy();
      expect(match.variance).toBe(0);
      expect(match.reviewed).toBe(false);
      tallyId = match.tally_id;
    }).toPass({ timeout: 10000 });

    // Cross-view: a separate Manager session reviews it through the real UI.
    // Manager has no Record Cash Payment form (canRecord=false) -- confirmed
    // while there.
    const mgrContext = await browser.newContext({ storageState: mgrAuthFile });
    const mgrPage = await mgrContext.newPage();
    try {
      await mgrPage.goto('/');
      await mgrPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await mgrPage.reload();
      await mgrPage.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 15000 });
      await mgrPage.getByRole('button', { name: 'Cash Tally', exact: true }).click({ timeout: 10000 });
      await mgrPage.waitForTimeout(800);
      await expect(mgrPage.getByRole('button', { name: 'Record Cash Payment' })).toHaveCount(0);

      const historyCard = mgrPage.locator('.dashboard-card', { hasText: 'Tally History' });
      const todayRow = historyCard.locator('tr.dashboard-table__row', { hasText: reference });
      await expect(todayRow).toBeVisible({ timeout: 10000 });
      await todayRow.getByRole('button', { name: 'Mark Reviewed' }).click();
      await expect(todayRow.getByRole('button', { name: 'Mark Reviewed' })).toHaveCount(0, { timeout: 10000 });
    } finally {
      await mgrContext.close();
    }

    await expect(async () => {
      const res = await fetch(`${BASE}/billing/cash-tally/list`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = res.data.find((t) => t.tally_id === tallyId);
      expect(match.reviewed).toBe(true);
      expect(match.reviewed_by).toBeTruthy();
    }).toPass({ timeout: 10000 });

    // Cross-view again: a fresh Front Desk session shows it reviewed.
    const fdContext2 = await browser.newContext({ storageState: fdAuthFile });
    const fdPage2 = await fdContext2.newPage();
    try {
      await fdPage2.goto('/');
      await fdPage2.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
      await fdPage2.reload();
      await fdPage2.getByRole('button', { name: 'Client Payments', exact: true }).click({ timeout: 15000 });
      await fdPage2.getByRole('button', { name: 'Cash Tally', exact: true }).click({ timeout: 10000 });
      await fdPage2.waitForTimeout(800);
      const historyCard2 = fdPage2.locator('.dashboard-card', { hasText: 'Tally History' });
      const freshTodayRow = historyCard2.locator('tr.dashboard-table__row', { hasText: reference });
      await expect(freshTodayRow.getByText('✓', { exact: false })).toBeVisible({ timeout: 10000 });
    } finally {
      await fdContext2.close();
    }
  } finally {
    await fdContext.close();
  }
});
