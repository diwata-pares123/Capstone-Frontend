// SOP Checklist/Compliance was fully built (Front Desk/Attendant/Groomer's
// daily checklist, Manager/BO's 7-day compliance oversight) but entirely
// local-only (sopCompletionStore) -- a tick on one browser was invisible
// to Manager/BO's compliance view on any other device, and to anyone else
// on the same shift. Real PATCH/DELETE /sop/:item_id/complete and
// GET /sop/completions are now wired in. item_id is an opaque string to
// the backend -- the existing SOP_ITEMS ids (e.g. 'fd-1') work directly,
// confirmed live, so the checklist's own content/structure is unchanged.
//
// This test proves the real cross-view loop: Front Desk ticks a real item
// through the real UI -> a separate Manager session's SOP Compliance page
// (a different screen, reading the same real endpoint with no audience
// filter) shows it done -> Front Desk unticks it -> Manager's view shows
// it as not done again.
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

const ITEM_TEXT = 'Count opening cash float and record it'; // fd-1

test('Front Desk ticks a real SOP item through the UI; a separate Manager session\'s compliance view reflects it, and unticking removes it there too', async ({ browser }) => {
  test.setTimeout(120000);
  test.skip(!fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile), 'Front Desk / Manager test credentials not available.');

  const fdToken = readToken(fdAuthFile);

  // Make sure it starts unticked, regardless of leftover state from a
  // previous run, so this test's own tick is unambiguous.
  await fetch(`${BASE}/sop/fd-1/complete`, { method: 'DELETE', headers: { Authorization: `Bearer ${fdToken}` } }).catch(() => {});

  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: 'SOP Checklist', exact: true }).click({ timeout: 15000 });
    await fdPage.waitForTimeout(1000);

    const row = fdPage.locator('.sop-check__item', { hasText: ITEM_TEXT });
    await expect(row).toBeVisible({ timeout: 10000 });
    await expect(row).not.toHaveClass(/sop-check__item--done/);
    await row.locator('input[type="checkbox"]').click();
    await expect(row).toHaveClass(/sop-check__item--done/, { timeout: 10000 });

    // Ground truth: a real completion now exists for today.
    await expect(async () => {
      const list = await fetch(`${BASE}/sop/completions`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = list.data.find((c) => c.item_id === 'fd-1');
      expect(match).toBeTruthy();
    }).toPass({ timeout: 10000 });

    // Cross-view: a separate Manager session's SOP Compliance page (reads
    // the same real endpoint, no audience filter) shows it done -- default
    // view is already Front Desk + today.
    const mgrContext = await browser.newContext({ storageState: mgrAuthFile });
    const mgrPage = await mgrContext.newPage();
    try {
      await mgrPage.goto('/');
      await mgrPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await mgrPage.reload();
      await mgrPage.getByRole('button', { name: 'SOP Compliance', exact: true }).click({ timeout: 15000 });
      await mgrPage.waitForTimeout(1500);
      // GAP FIX: SopCompliancePage.jsx fires 7 concurrent fetches on mount
      // (one per day of its 7-day history) plus a separate listAccounts
      // call -- the preceding 1500ms sleep plus a 10000ms retry budget
      // (11.5s total) isn't reliably enough for all of those to resolve
      // under current real data volume. The .sop-comp__done/--missed
      // classes and rendering logic are confirmed correct in source; this
      // was purely a wait-budget gap, same growing-data-volume pattern
      // already documented elsewhere in this suite.
      const item = mgrPage.locator('.sop-comp__item', { hasText: ITEM_TEXT });
      await expect(item).toBeVisible({ timeout: 20000 });
      await expect(item.locator('.sop-comp__done')).toBeVisible({ timeout: 20000 });
    } finally {
      await mgrContext.close();
    }

    // Untick through the real UI.
    await row.locator('input[type="checkbox"]').click();
    await expect(row).not.toHaveClass(/sop-check__item--done/, { timeout: 10000 });

    await expect(async () => {
      const list = await fetch(`${BASE}/sop/completions`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const match = list.data.find((c) => c.item_id === 'fd-1');
      expect(match).toBeFalsy();
    }).toPass({ timeout: 10000 });

    // Cross-view again: Manager's compliance view shows it missing now.
    const mgrContext2 = await browser.newContext({ storageState: mgrAuthFile });
    const mgrPage2 = await mgrContext2.newPage();
    try {
      await mgrPage2.goto('/');
      await mgrPage2.evaluate(() => localStorage.setItem('currentView', 'manager'));
      await mgrPage2.reload();
      await mgrPage2.getByRole('button', { name: 'SOP Compliance', exact: true }).click({ timeout: 15000 });
      await mgrPage2.waitForTimeout(1500);
      const item2 = mgrPage2.locator('.sop-comp__item', { hasText: ITEM_TEXT });
      await expect(item2.locator('.sop-comp__missed')).toBeVisible({ timeout: 20000 });
    } finally {
      await mgrContext2.close();
    }
  } finally {
    await fetch(`${BASE}/sop/fd-1/complete`, { method: 'DELETE', headers: { Authorization: `Bearer ${fdToken}` } }).catch(() => {});
    await fdContext.close();
  }
});
