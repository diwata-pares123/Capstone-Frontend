// New test case, not a bug fix: the backend's setSchedule() call already
// worked, but no screen ever called it -- ManagerStaffProfilePage's Weekly
// Schedule table was read-only. This covers the new real per-day edit UI:
// Manager picks a real staff member, edits one day (toggling it to a day
// off, then back to a working day with real hours), and each change is
// confirmed against the real backend, not just the UI re-rendering.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const authFile = path.join(__dirname, '.auth', 'manager.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test.describe('Manager Staff Profile: real per-day schedule editing', () => {
  test('toggling a day to Day Off, then setting real hours on another day, both persist to the real backend', async ({ page }) => {
    test.setTimeout(60000);
    test.skip(!fs.existsSync(authFile), 'No Manager test credential available -- set MANAGER_TEST_EMAIL/PASSWORD.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();
    const token = await page.evaluate(() => localStorage.getItem('access_token'));

    await page.getByRole('button', { name: 'Staff', exact: true }).click();
    await page.waitForTimeout(1200);
    const firstRow = page.locator('.dashboard-table__row').first();
    await expect(firstRow).toBeVisible({ timeout: 10000 });
    await firstRow.getByRole('button', { name: 'View Details' }).click();
    await page.waitForTimeout(1200);

    // Ground truth needs the real staff_id shown on the profile header
    // ("ID: <uuid>") rather than re-deriving it from the list.
    const staffId = (await page.locator('.staff-profile-hero__meta').textContent())
      ?.match(/ID:\s*([0-9a-f-]{36})/i)?.[1];
    expect(staffId).toBeTruthy();

    // GAP: this staff member may have zero schedule rows at all yet (every
    // day defaults to "Day Off" with nothing saved, confirmed live) -- so
    // this can't rely on discovering an already-working day. Target Monday
    // (DashboardTable renders Sunday..Saturday in that fixed order, so it's
    // always row index 1) and drive both directions explicitly regardless
    // of its current state.
    const scheduleTable = page.locator('.staff-profile-table').first();
    const targetRow = scheduleTable.locator('.dashboard-table__row').nth(1);
    await expect(targetRow.locator('td').first()).toHaveText('Monday');
    const targetDayIndex = 1;

    // First: real working hours, regardless of whatever state it was in.
    await targetRow.locator('.staff-profile-edit-btn').click();
    const dayOffCheckbox = targetRow.locator('input[type="checkbox"]');
    if (await dayOffCheckbox.isChecked()) await dayOffCheckbox.uncheck();
    await targetRow.locator('input[type="time"]').first().fill('10:15');
    await targetRow.locator('input[type="time"]').nth(1).fill('18:45');
    await targetRow.getByRole('button', { name: 'Save', exact: true }).click();
    await page.waitForTimeout(800);
    await expect(targetRow).toContainText('10:15 AM');
    await expect(targetRow).toContainText('6:45 PM');

    await expect(async () => {
      const res = await fetch(`${BASE}/staff/schedule/${staffId}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const row = res.data.find((r) => r.day_of_week === targetDayIndex);
      expect(row?.is_day_off).toBe(false);
      // GET echoes HH:mm:ss (confirmed live) even though POST takes HH:mm.
      expect(row?.shift_start?.slice(0, 5)).toBe('10:15');
      expect(row?.shift_end?.slice(0, 5)).toBe('18:45');
    }).toPass({ timeout: 8000 });

    // Then: toggle the same day to Day Off.
    await targetRow.locator('.staff-profile-edit-btn').click();
    await targetRow.locator('input[type="checkbox"]').check();
    await targetRow.getByRole('button', { name: 'Save', exact: true }).click();
    await page.waitForTimeout(800);
    await expect(targetRow.locator('.staff-profile-dayoff')).toHaveText('Day Off');

    await expect(async () => {
      const res = await fetch(`${BASE}/staff/schedule/${staffId}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      const row = res.data.find((r) => r.day_of_week === targetDayIndex);
      expect(row?.is_day_off).toBe(true);
    }).toPass({ timeout: 8000 });
  });

});

test.describe('Front Desk Staff Profile: schedule stays read-only', () => {
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
  test.use({ storageState: fs.existsSync(fdAuthFile) ? fdAuthFile : undefined });

  test('Front Desk sees no edit button on the schedule at all', async ({ page }) => {
    test.skip(!fs.existsSync(fdAuthFile), 'No Front Desk test credential available.');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();

    await page.getByRole('button', { name: 'Staff', exact: true }).click();
    await page.waitForTimeout(1200);
    const firstRow = page.locator('.dashboard-table__row').first();
    await expect(firstRow).toBeVisible({ timeout: 10000 });
    await firstRow.getByRole('button', { name: 'View Details' }).click();
    await page.waitForTimeout(1200);

    await expect(page.locator('.staff-profile-edit-btn')).toHaveCount(0);
  });
});
