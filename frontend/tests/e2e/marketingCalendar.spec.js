// Marketing Calendar (Manager plans/edits content, Business Owner views it
// read-only) was fully built but entirely local-only (marketingStore) -- a
// post planned on one browser was invisible to anyone else, including the
// Business Owner's own oversight view. Real POST/PATCH/DELETE
// /marketing/calendar(/:entry_id) + GET /marketing/calendar are now wired
// in. Confirmed live: the enums (platform/type/status) already matched the
// backend's exactly, so no remapping was needed; Business Owner gets a real
// 403 on write, matching the existing canEdit={!isOwner} prop exactly.
//
// This test proves the real cross-view loop: Manager creates a real entry
// through the real UI -> a separate Business Owner session's calendar (same
// ManagerView, isOwner=true, canEdit=false) shows it and cannot edit it ->
// Manager edits it through the real UI -> Manager deletes it through the
// real UI -> the Business Owner session no longer sees it.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('Manager plans, edits and deletes a real marketing entry through the UI; a separate Business Owner session sees it (read-only) and then sees it removed', async ({ browser }) => {
  test.setTimeout(60000);
  test.skip(!fs.existsSync(mgrAuthFile) || !fs.existsSync(boAuthFile), 'Manager / Business Owner test credentials not available.');

  const mgrToken = readToken(mgrAuthFile);
  const title = `E2E marketing entry ${Date.now()}`;
  let entryId;

  const mgrContext = await browser.newContext({ storageState: mgrAuthFile });
  const mgrPage = await mgrContext.newPage();
  try {
    await mgrPage.goto('/');
    await mgrPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await mgrPage.reload();
    await mgrPage.getByRole('button', { name: 'Marketing Calendar', exact: true }).click({ timeout: 15000 });
    await mgrPage.waitForTimeout(800);

    await mgrPage.getByRole('button', { name: '+ Plan Content' }).click();
    await mgrPage.locator('.mk-cal__form input[type="text"]').fill(title);
    await mgrPage.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(mgrPage.getByRole('heading', { name: 'Plan Content' })).toHaveCount(0, { timeout: 10000 });

    const chip = mgrPage.getByRole('button', { name: title, exact: true });
    await expect(chip).toBeVisible({ timeout: 10000 });

    // Ground truth: a real entry now exists.
    await expect(async () => {
      const list = await fetch(`${BASE}/marketing/calendar`, { headers: { Authorization: `Bearer ${mgrToken}` } }).then((r) => r.json());
      const match = list.data.find((e) => e.title === title);
      expect(match).toBeTruthy();
      entryId = match.entry_id;
    }).toPass({ timeout: 10000 });

    // Cross-view: a separate Business Owner session sees it but can't edit it.
    const boContext = await browser.newContext({ storageState: boAuthFile });
    const boPage = await boContext.newPage();
    try {
      await boPage.goto('/');
      await boPage.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
      await boPage.reload();
      await boPage.getByRole('button', { name: 'Marketing Calendar', exact: true }).click({ timeout: 15000 });
      await boPage.waitForTimeout(800);
      await expect(boPage.getByRole('button', { name: '+ Plan Content' })).toHaveCount(0);
      const boChip = boPage.getByRole('button', { name: title, exact: true });
      await expect(boChip).toBeVisible({ timeout: 10000 });
      await expect(boChip).toBeDisabled();
    } finally {
      await boContext.close();
    }

    // Edit through the real UI.
    // GAP FIX (test only): the Status field used to be a native <select> --
    // now a CustomSelect, same pattern used across the rest of this suite
    // (click the trigger, then the matching option).
    await chip.click();
    const statusField = mgrPage.locator('.mk-cal__form label', { hasText: 'Status' });
    await statusField.locator('.custom-select__trigger').click();
    await statusField.locator('.custom-select__option', { hasText: 'Scheduled' }).click();
    await mgrPage.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(mgrPage.getByRole('heading', { name: 'Edit Content' })).toHaveCount(0, { timeout: 10000 });

    await expect(async () => {
      const list = await fetch(`${BASE}/marketing/calendar`, { headers: { Authorization: `Bearer ${mgrToken}` } }).then((r) => r.json());
      const match = list.data.find((e) => e.entry_id === entryId);
      expect(match?.status).toBe('Scheduled');
    }).toPass({ timeout: 10000 });

    // Delete through the real UI.
    await chip.click();
    await mgrPage.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(mgrPage.getByRole('button', { name: title, exact: true })).toHaveCount(0, { timeout: 10000 });

    await expect(async () => {
      const list = await fetch(`${BASE}/marketing/calendar`, { headers: { Authorization: `Bearer ${mgrToken}` } }).then((r) => r.json());
      expect(list.data.find((e) => e.entry_id === entryId)).toBeFalsy();
    }).toPass({ timeout: 10000 });
    entryId = undefined;

    // Cross-view again: a fresh Business Owner session no longer sees it.
    const boContext2 = await browser.newContext({ storageState: boAuthFile });
    const boPage2 = await boContext2.newPage();
    try {
      await boPage2.goto('/');
      await boPage2.evaluate(() => localStorage.setItem('currentView', 'bussowner'));
      await boPage2.reload();
      await boPage2.getByRole('button', { name: 'Marketing Calendar', exact: true }).click({ timeout: 15000 });
      await boPage2.waitForTimeout(800);
      await expect(boPage2.getByRole('button', { name: title, exact: true })).toHaveCount(0);
    } finally {
      await boContext2.close();
    }
  } finally {
    if (entryId) await fetch(`${BASE}/marketing/calendar/${entryId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${mgrToken}` } }).catch(() => {});
    await mgrContext.close();
  }
});
