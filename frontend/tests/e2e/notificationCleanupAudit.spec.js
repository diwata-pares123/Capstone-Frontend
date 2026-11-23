// GAP FIX audit: after removing the local-only notify() calls across 8
// files (superseded by the real backend GET /notifications system since
// Capstone-Backend commit 398782f), the raw API-level firing itself is
// already covered by that backend's own passing
// tests/integration/notifications.spec.ts -- duplicating that here would be
// redundant. What backend's own suite can't see is FE-scoped:
//
// 1) AttendantInventoryView.jsx's requestRestock() was restructured, not
//    blanket-deleted, to keep the local notify for the two sub-cases the
//    backend still doesn't cover (water refill, a damaged guest item
//    requested with a real token) while dropping it only for the sub-case
//    now covered by the real purchase-request notification. This proves
//    that restructuring actually works through the real UI, not just that
//    it reads correctly.
// 2) The real NotificationBell (not a raw API probe) genuinely surfaces the
//    backend's notification to a separate, real Business Owner session.
//    (Found live while writing this test, correcting the original handoff's
//    "manager + bussowner only" framing: inventory.controller.ts only
//    excludes the FILER's own role-mapped audience from
//    ['frontdesk','manager','bussowner'] -- an Attendant/Groomer filer isn't
//    in that exclusion map at all, so Front Desk gets notified too in this
//    case. "manager + bussowner only" holds specifically when the filer IS
//    frontdesk/manager/bussowner.)
// 3) ServiceBookingPage.jsx's pawtel waiver gap: a Pet Hotel booking's
//    waiver card now shows and downloads the real Boarding & Daycare
//    Agreement PDF instead of the generic auto-generated fallback text.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
const attendant2AuthFile = path.join(__dirname, '.auth', 'attendant2.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const poAuthFile = path.join(__dirname, '.auth', 'petOwner.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test.describe('Notification cleanup audit -- real UI, real backend', () => {
  test.skip(
    !fs.existsSync(boAuthFile) || !fs.existsSync(attendant2AuthFile) || !fs.existsSync(fdAuthFile),
    'Business Owner / Attendant(specialization) / Front Desk test credentials not available.'
  );

  test('a consumable restock requested through the real Attendant UI reaches Business Owner\'s real NotificationBell (and Front Desk\'s real notifications, since an Attendant filer isn\'t excluded from that audience)', async ({ browser }) => {
    test.setTimeout(90000);
    const boToken = readToken(boAuthFile);

    // ── Setup (not under test): same real-catalog-item pattern as
    //    attendantRestockRequest.spec.js -- a real consumable, genuinely out
    //    of stock, with any leftover request cleared first. ──
    const catalog = await fetch(`${BASE}/inventory?page_size=2000`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
    const catalog2 = catalog.pagination?.total_pages > 1
      ? await fetch(`${BASE}/inventory?page_size=2000&page=2`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json())
      : { data: [] };
    const allItems = [...(catalog.data || []), ...(catalog2.data || [])];
    const target = allItems.find((i) => ['Food', 'Treats', 'Pee Pads & Diapers', 'General Inventory'].includes(i.type) && i.is_active !== false);
    expect(target).toBeTruthy();
    const itemId = target.item_id;
    const originalStock = target.stock_quantity;

    await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { method: 'DELETE', headers: { Authorization: `Bearer ${boToken}` } }).catch(() => {});
    const setLow = await fetch(`${BASE}/inventory/${itemId}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
      body: JSON.stringify({ stock_quantity: 0 }),
    }).then((r) => r.json());
    expect(setLow.success).toBe(true);

    try {
      // ── The real thing under test: Attendant files the request through
      //    the real, restructured UI code path. ──
      const attendantContext = await browser.newContext({ storageState: attendant2AuthFile });
      const attendantPage = await attendantContext.newPage();
      await attendantPage.goto('/');
      await attendantPage.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
      // React.StrictMode double-mount race (confirmed live earlier this
      // suite): wait for the real GET /inventory response TWICE before
      // interacting, or the first (discarded) mount's local fallback
      // catalog is still what's rendered.
      await attendantPage.reload();
      await attendantPage.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');
      await attendantPage.waitForResponse((r) => r.url().includes('/inventory?') && r.request().method() === 'GET');

      await attendantPage.getByRole('button', { name: /^Inventory/ }).click({ timeout: 20000 });
      await attendantPage.getByRole('tab', { name: 'Consumables' }).click();
      await attendantPage.getByPlaceholder('Search items').fill(target.name);

      const row = attendantPage.locator('.ai-row', { hasText: target.name });
      await expect(row).toBeVisible({ timeout: 10000 });
      const requestBtn = row.getByRole('button', { name: /Request restock/i });
      await expect(requestBtn).toBeVisible();
      await requestBtn.click();
      await expect(row.getByRole('button', { name: /Requested/i })).toBeVisible({ timeout: 5000 });

      // Ground truth: the real purchase-request was actually saved.
      await expect(async () => {
        const afterRequest = await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { headers: { Authorization: `Bearer ${boToken}` } }).then((r) => r.json());
        expect(afterRequest.success).toBe(true);
        expect(afterRequest.data?.status).toBe('Pending');
      }).toPass({ timeout: 10000 });
      await attendantContext.close();

      // ── The actual thing under test: a SEPARATE, real Business Owner
      //    session's real NotificationBell (not a raw API probe) shows it. ──
      const boContext = await browser.newContext({ storageState: boAuthFile });
      const boPage = await boContext.newPage();
      await boPage.goto('/');
      await boPage.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
      await boPage.reload();
      await boPage.waitForTimeout(1000);

      await expect(async () => {
        if (!(await boPage.locator('.notif-bell__panel').isVisible())) {
          await boPage.locator('.notif-bell__btn').click();
        }
        const match = boPage.locator('.notif-bell__item', { hasText: 'New purchase request' }).filter({ hasText: itemId }).first();
        await expect(match).toBeVisible({ timeout: 3000 });
      }).toPass({ timeout: 20000 });
      await boContext.close();

      // GAP IN UNDERSTANDING, FOUND LIVE BY THIS TEST: inventory.controller.ts's
      // real rule excludes only the FILER's own role-mapped audience from
      // ['frontdesk', 'manager', 'bussowner'] (callerAudience = {1: 'bussowner',
      // 2: 'frontdesk', 5: 'manager'}) -- an Attendant (role 3) isn't in that
      // map at all, so nothing is excluded and Front Desk gets notified too.
      // "manager + bussowner only" only holds when the filer IS frontdesk/
      // manager/bussowner. Confirm Front Desk's real notification exists here
      // instead of asserting it doesn't.
      const fdToken = readToken(fdAuthFile);
      const fdNotifs = await fetch(`${BASE}/notifications`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
      const fdHasIt = (fdNotifs.data || []).some((n) => n.title === 'New purchase request' && String(n.body).includes(itemId));
      expect(fdHasIt).toBe(true);
    } finally {
      // ── Cleanup: never leave a real catalog item altered. ──
      await fetch(`${BASE}/inventory/${itemId}/purchase-request`, { method: 'DELETE', headers: { Authorization: `Bearer ${boToken}` } }).catch(() => {});
      await fetch(`${BASE}/inventory/${itemId}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
        body: JSON.stringify({ stock_quantity: originalStock }),
      }).catch(() => {});
    }
  });

  test('a Pet Hotel booking shows and downloads the real Boarding & Daycare Agreement waiver, not the generic fallback', async ({ browser }) => {
    test.setTimeout(45000);
    test.skip(!fs.existsSync(poAuthFile), 'No Pet Owner test credential available.');

    const context = await browser.newContext({ storageState: poAuthFile });
    const page = await context.newPage();
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'pawtel'));
    await page.reload();

    await page.getByRole('button', { name: 'Book a Stay' }).click();

    // The real gap: pawtel had no waiver config at all, so this card used
    // to show the generic "Temporary Waiver" title/copy instead.
    await expect(page.locator('.booking-card__title', { hasText: 'Boarding & Daycare Agreement' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/I understand that I need to sign the Boarding & Daycare Agreement/)).toBeVisible();
    await expect(page.getByRole('button', { name: /^Temporary Waiver$/ })).toHaveCount(0);

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /Download Boarding & Daycare Agreement/ }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('BOARDING-DAYCARE-AGREEMENT.docx.pdf');

    await context.close();
  });
});
