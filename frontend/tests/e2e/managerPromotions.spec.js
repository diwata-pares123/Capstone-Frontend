// Manager Promotions' real create/edit (GET /promotions is public, used by
// the landing page; POST/PATCH/.../archive/.../restore are Business Owner/
// Manager-only) was already confirmed working at the integration tier
// (promotions.test.cjs) but had never been driven through the real UI
// end-to-end.
//
// GAP FIX: this file used to end on a "Delete" button click -- that button
// no longer exists in the UI at all (replaced by "Archive" at some earlier
// point; the real DELETE endpoint/deletePromotion() still exists in
// promotionsService.js but nothing calls it anymore), so this test had been
// silently broken before archive/restore was ever wired to the real
// backend. Rewritten to match the real current UI/UX: archive (not
// delete) is the terminal action, and now that archive/restore are wired
// to the real PATCH .../archive and .../restore (is_active flag), this also
// proves the real full loop -- archived drops out of the public list but
// stays visible to staff via /promotions/all, and restore brings it back.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const authFile = path.join(__dirname, '.auth', 'manager.json');
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

// GAP FIX (stale, pre-dates the real approval workflow): a Manager's
// create/edit now always comes back pending and is excluded from the
// public list until a Business Owner approves it (see
// bussowner_view/OwnerApprovalsPage.jsx, which has its own dedicated
// approval-workflow test coverage). This test's own focus is the CRUD +
// archive/restore loop, not the approval step itself, so it approves via a
// direct API call right after create and after edit to get back to the
// same "already approved" state the rest of this test was written against.
function approveAsOwner(promotionId) {
  if (!fs.existsSync(boAuthFile)) return Promise.resolve();
  const boToken = JSON.parse(fs.readFileSync(boAuthFile, 'utf-8')).origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
  return fetch(`${BASE}/promotions/${promotionId}/review`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
    body: JSON.stringify({ decision: 'approved', confirmed: true }),
  });
}

test.describe('Manager Promotions: real create, edit, archive, and restore through the UI', () => {
  test('a promotion created, edited, archived, and restored through the real UI is reflected on the public and staff endpoints at every step', async ({ page }) => {
    test.setTimeout(45000);
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');
    test.skip(!fs.existsSync(boAuthFile), 'No Business Owner test credential available -- set BUSINESS_OWNER_TEST_EMAIL/PASSWORD.');

    const token = JSON.parse(fs.readFileSync(authFile, 'utf-8')).origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    const heading = `E2E Promo ${Date.now()}`;
    const updatedHeading = `${heading} (Updated)`;

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    await page.getByRole('button', { name: 'Promotions', exact: true }).click();
    // Wait for the real staff fetch to actually resolve (not a blind
    // timeout) -- clicking Add Promotion before `source` flips from its
    // initial 'local' default to 'backend' would silently create the new
    // promotion in local storage instead of via the real API.
    await expect(page.locator('.promo-card').first()).toBeVisible({ timeout: 8000 });

    // Create
    await page.getByRole('button', { name: '+ Add Promotion' }).click();
    await page.locator('#promo-heading').fill(heading);
    await page.locator('#promo-text').fill('A real promotion created end-to-end by an automated test.');
    await page.locator('#promo-btn-text').fill('Learn More');
    await page.locator('.promo-form__save').click();
    await page.locator('.promo-modal__btn--confirm').click();

    const card = page.locator('.promo-card', { hasText: heading });
    await expect(card).toBeVisible({ timeout: 8000 });

    let promotionId;
    await expect(async () => {
      const staffList = await fetch(`${BASE}/promotions/all`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const match = staffList.data.find((p) => p.heading === heading);
      expect(match).toBeTruthy();
      expect(match.approval_status).toBe('pending');
      promotionId = match.promotion_id;
    }).toPass({ timeout: 8000 });
    await approveAsOwner(promotionId);

    // Edit
    await card.getByRole('button', { name: 'Edit', exact: true }).click();
    await page.locator('#promo-heading').fill(updatedHeading);
    await page.locator('.promo-form__save').click();
    await page.locator('.promo-modal__btn--confirm').click();

    const updatedCard = page.locator('.promo-card', { hasText: updatedHeading });
    await expect(updatedCard).toBeVisible({ timeout: 8000 });
    // Exactly one card should carry the updated heading -- the old exact
    // (non-"(Updated)") heading is checked against the real backend below,
    // since `heading` is itself a text substring of `updatedHeading`.
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toHaveCount(1);

    // An edit also reopens it to pending (see GAP FIX note above), so check
    // the staff list for the rename, then re-approve for the archive/restore
    // steps below, which assume an already-public promo.
    await expect(async () => {
      const staffList = await fetch(`${BASE}/promotions/all`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const match = staffList.data.find((p) => p.promotion_id === promotionId);
      expect(match).toBeTruthy();
      expect(match.heading).toBe(updatedHeading);
      expect(match.approval_status).toBe('pending');
    }).toPass({ timeout: 8000 });
    await approveAsOwner(promotionId);
    await expect(async () => {
      const list = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(list.data.some((p) => p.heading === updatedHeading)).toBe(true);
      expect(list.data.some((p) => p.heading === heading)).toBe(false);
    }).toPass({ timeout: 8000 });

    // Archive through the real UI (confirm modal, same pattern as save)
    await updatedCard.getByRole('button', { name: 'Archive', exact: true }).click();
    await page.locator('.promo-modal__btn--confirm').click();
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toHaveCount(0, { timeout: 8000 });
    await page.waitForTimeout(500);

    // Ground truth: archived means is_active: false -- gone from the public
    // list, but still visible to staff via /promotions/all.
    await expect(async () => {
      const publicList = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(publicList.data.some((p) => p.promotion_id === promotionId)).toBe(false);
      const staffList = await fetch(`${BASE}/promotions/all`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const archived = staffList.data.find((p) => p.promotion_id === promotionId);
      expect(archived).toBeTruthy();
      expect(archived.is_active).toBe(false);
    }).toPass({ timeout: 8000 });

    // The Archived tab shows it, with a Restore button
    await page.getByRole('button', { name: /^Archived/ }).click();
    const archivedCard = page.locator('.promo-card', { hasText: updatedHeading });
    await expect(archivedCard).toBeVisible({ timeout: 8000 });

    // Restore through the real UI
    await archivedCard.getByRole('button', { name: 'Restore', exact: true }).click();
    await page.locator('.promo-modal__btn--confirm').click();
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toHaveCount(0, { timeout: 8000 });

    await page.getByRole('button', { name: /^Active/ }).click();
    await expect(page.locator('.promo-card', { hasText: updatedHeading })).toBeVisible({ timeout: 8000 });

    // Ground truth: restored means is_active: true again -- back in the
    // public list.
    await expect(async () => {
      const publicList = await fetch(`${BASE}/promotions`).then((r) => r.json());
      expect(publicList.data.some((p) => p.promotion_id === promotionId)).toBe(true);
    }).toPass({ timeout: 8000 });

    // Cleanup: archive it back off so this test doesn't leave junk
    // promotions permanently live on the real public landing page.
    await fetch(`${BASE}/promotions/${promotionId}/archive`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } });
  });
});
