// Backend shipped real availability-block endpoints (POST/GET/DELETE
// booking/availability/block[s]) -- Front Desk/Manager's "Booking
// Availability" tab was a fully built UI, but it only ever read/wrote a
// local, per-browser store (availabilityStore), so blocking a slot in one
// browser was invisible to a real Pet Owner's own device. Both cross-view
// tests below are the real point: an action taken as staff must actually
// change what a DIFFERENT role, in a DIFFERENT browser session, sees on the
// real booking calendar -- not just that the backend recorded it.
//
// Manager's own "Booking Availability" tab renders this exact same
// BookingAvailabilityPage.jsx component (confirmed in source: ManagerView.jsx
// passes it the same props Front Desk does, gated only on `!isOwner`) --
// not re-tested separately here, same precedent as other shared-component
// coverage in this suite.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');

// A fixed date well outside the 2-11-months-ahead random window the other
// booking tests use (petOwnerBooking.spec.js, bookingPricing.spec.js,
// bookGroomingService.js helper) and distinct per test, so these tests never
// collide with each other or with unrelated booking tests over real shared
// data (the backend enforces one booking per exact date+time+service_type).
function monthsAheadDate(monthsAhead, dayOfMonth) {
  const now = new Date();
  let month = now.getMonth() + monthsAhead;
  const year = now.getFullYear() + Math.floor(month / 12);
  month = month % 12;
  return { iso: `${year}-${String(month + 1).padStart(2, '0')}-${String(dayOfMonth).padStart(2, '0')}`, monthsAhead };
}

async function openFrontDeskBookingAvailability(browser) {
  const context = await browser.newContext({ storageState: fdAuthFile });
  const page = await context.newPage();
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();
  await page.getByText('Booking Availability', { exact: true }).click();
  await page.waitForTimeout(800);
  return { context, page };
}

async function openPetOwnerGroomingBooking(browser) {
  const context = await browser.newContext({ storageState: petOwnerAuthFile });
  const page = await context.newPage();
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('bookingService', 'pawlor'); // grooming
    localStorage.setItem('currentView', 'booking');
  });
  await page.reload();
  await page.waitForTimeout(800);
  return { context, page };
}

async function navigateCalendarMonths(page, monthsAhead) {
  for (let i = 0; i < monthsAhead; i += 1) {
    await page.locator('.calendar-nav').nth(1).click();
  }
}

test.describe('Booking Availability — staff blocks, Pet Owner\'s real calendar reflects it', () => {
  test.skip(!fs.existsSync(fdAuthFile) || !fs.existsSync(petOwnerAuthFile), 'Front Desk / Pet Owner test credentials not available.');

  test('Front Desk blocks a specific time slot; a separate Pet Owner session loses it from the real booking calendar, then gets it back on unblock', async ({ browser }) => {
    test.setTimeout(90000);
    const { iso: date, monthsAhead } = monthsAheadDate(14, 12);
    const blockedSlot = '10:00 AM';
    const openSlot = '11:00 AM';

    const { context: fdContext, page: fdPage } = await openFrontDeskBookingAvailability(browser);
    let blockId;
    try {
      await fdPage.locator('input[aria-label="Date"]').fill(date);
      await fdPage.waitForTimeout(500);

      // Block the slot through the real UI (not a raw API call).
      await fdPage.getByRole('button', { name: new RegExp(`^${blockedSlot}`) }).click();
      await fdPage.waitForTimeout(600);
      await expect(fdPage.getByRole('button', { name: new RegExp(`^${blockedSlot}`) })).toContainText('Blocked');

      // Ground truth: a real block row now exists for this date+service+time.
      const fdToken = await fdPage.evaluate(() => localStorage.getItem('access_token'));
      await expect(async () => {
        const list = await fetch(`${BASE}/booking/availability/blocks`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
        const match = (list.data || []).find((b) => b.block_date === date && b.time_slot === '10:00' && b.service_type_id === 1);
        expect(match).toBeTruthy();
        blockId = match.block_id;
      }).toPass({ timeout: 8000 });

      // Cross-view: a completely separate Pet Owner session, same date+service.
      const { context: poContext, page: poPage } = await openPetOwnerGroomingBooking(browser);
      try {
        await navigateCalendarMonths(poPage, monthsAhead);
        await poPage.locator('.calendar-day:not([disabled])').filter({ hasText: /^12$/ }).first().click();
        await poPage.waitForTimeout(1200);

        await expect(poPage.getByRole('button', { name: blockedSlot, exact: true })).toBeDisabled();
        await expect(poPage.getByRole('button', { name: openSlot, exact: true })).toBeEnabled();
      } finally {
        await poContext.close();
      }

      // Unblock through the real UI.
      await fdPage.getByRole('button', { name: new RegExp(`^${blockedSlot}`) }).click();
      await fdPage.waitForTimeout(600);
      await expect(fdPage.getByRole('button', { name: new RegExp(`^${blockedSlot}`) })).toContainText('Open');

      await expect(async () => {
        const list = await fetch(`${BASE}/booking/availability/blocks`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
        const stillThere = (list.data || []).find((b) => b.block_id === blockId);
        expect(stillThere).toBeFalsy();
      }).toPass({ timeout: 8000 });
      blockId = undefined;

      // Cross-view again: the same slot is bookable again for a fresh Pet Owner session.
      const { context: poContext2, page: poPage2 } = await openPetOwnerGroomingBooking(browser);
      try {
        await navigateCalendarMonths(poPage2, monthsAhead);
        await poPage2.locator('.calendar-day:not([disabled])').filter({ hasText: /^12$/ }).first().click();
        await poPage2.waitForTimeout(1200);
        await expect(poPage2.getByRole('button', { name: blockedSlot, exact: true })).toBeEnabled();
      } finally {
        await poContext2.close();
      }
    } finally {
      if (blockId) {
        const fdToken = await fdPage.evaluate(() => localStorage.getItem('access_token')).catch(() => null);
        if (fdToken) await fetch(`${BASE}/booking/availability/block/${blockId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${fdToken}` } }).catch(() => {});
      }
      await fdContext.close();
    }
  });

  test('Front Desk closes a whole day with a reason; a separate Pet Owner session sees the real closure banner and cannot book any slot, then reopening restores it', async ({ browser }) => {
    test.setTimeout(90000);
    const { iso: date, monthsAhead } = monthsAheadDate(14, 13);
    const reason = `Facility deep cleaning ${Date.now()}`;

    const { context: fdContext, page: fdPage } = await openFrontDeskBookingAvailability(browser);
    let blockId;
    try {
      const closedForm = fdPage.locator('.avail__form');
      await closedForm.locator('input[type="date"]').fill(date);
      // GAP FIX (test only): this field used to be a native <select> -- now
      // a CustomSelect, same pattern used across the rest of this suite.
      await closedForm.locator('.custom-select__trigger').click();
      await closedForm.locator('.custom-select__option', { hasText: 'Pet Grooming' }).click();
      await closedForm.locator('input[type="text"]').fill(reason);
      await closedForm.getByRole('button', { name: 'Close This Day' }).click();
      await fdPage.waitForTimeout(800);

      await expect(fdPage.locator('.avail__closure', { hasText: reason })).toBeVisible();

      const fdToken = await fdPage.evaluate(() => localStorage.getItem('access_token'));
      await expect(async () => {
        const list = await fetch(`${BASE}/booking/availability/blocks`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
        const match = (list.data || []).find((b) => b.block_date === date && b.time_slot === null && b.service_type_id === 1 && b.reason === reason);
        expect(match).toBeTruthy();
        blockId = match.block_id;
      }).toPass({ timeout: 8000 });

      // Cross-view: a separate Pet Owner session sees the day closed and can't select any slot.
      const { context: poContext, page: poPage } = await openPetOwnerGroomingBooking(browser);
      try {
        await navigateCalendarMonths(poPage, monthsAhead);
        await poPage.locator('.calendar-day:not([disabled])').filter({ hasText: /^13$/ }).first().click();
        await poPage.waitForTimeout(1200);

        await expect(poPage.locator('.slots-closed')).toContainText(reason);
        const anyEnabledSlot = poPage.locator('.slot-btn:not([disabled])');
        await expect(anyEnabledSlot).toHaveCount(0);
      } finally {
        await poContext.close();
      }

      // Reopen through the real UI.
      await fdPage.locator('.avail__closure', { hasText: reason }).getByRole('button', { name: 'Reopen' }).click();
      await fdPage.waitForTimeout(800);
      await expect(fdPage.locator('.avail__closure', { hasText: reason })).toHaveCount(0);

      await expect(async () => {
        const list = await fetch(`${BASE}/booking/availability/blocks`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
        const stillThere = (list.data || []).find((b) => b.block_id === blockId);
        expect(stillThere).toBeFalsy();
      }).toPass({ timeout: 8000 });
      blockId = undefined;

      // Cross-view again: the day is bookable for a fresh Pet Owner session.
      const { context: poContext2, page: poPage2 } = await openPetOwnerGroomingBooking(browser);
      try {
        await navigateCalendarMonths(poPage2, monthsAhead);
        await poPage2.locator('.calendar-day:not([disabled])').filter({ hasText: /^13$/ }).first().click();
        await poPage2.waitForTimeout(1200);
        await expect(poPage2.locator('.slots-closed')).toHaveCount(0);
        await expect(poPage2.locator('.slot-btn:not([disabled])').first()).toBeVisible();
      } finally {
        await poContext2.close();
      }
    } finally {
      if (blockId) {
        const fdToken = await fdPage.evaluate(() => localStorage.getItem('access_token')).catch(() => null);
        if (fdToken) await fetch(`${BASE}/booking/availability/block/${blockId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${fdToken}` } }).catch(() => {});
      }
      await fdContext.close();
    }
  });
});
