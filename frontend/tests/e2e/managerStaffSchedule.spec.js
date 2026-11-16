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
  const mgrAuthFile2 = path.join(__dirname, '.auth', 'manager.json');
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

  // GAP FIX: GET /staff/schedule/:staff_id, /staff/attendance/:staff_id, and
  // both bulk variants used to be @Roles(1, 5) -- a real, confirmed-live 403
  // for Front Desk on all four, even though ManagerStaffProfilePage.jsx (the
  // exact same component Front Desk's own "Staff" tab renders) always called
  // them with no role check, each wrapped in a bare .catch(() => {}) --
  // silently leaving the Weekly Schedule and Clock In/Out Log sections empty
  // with no error shown, same bug class getAssignments already had fixed
  // once in this same controller. Backend widened all four to @Roles(1, 2,
  // 5) -- this proves the real data (not just "no error thrown") actually
  // reaches Front Desk's own screen, by setting a known value through a
  // separate Manager session first and confirming Front Desk sees that
  // exact value, not an empty table.
  test('Front Desk\'s own Staff Profile shows real schedule and attendance data, not silently empty sections', async ({ page, browser }) => {
    test.setTimeout(90000);
    test.skip(!fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile2), 'Front Desk / Manager test credentials not available.');

    const mgrSession = JSON.parse(fs.readFileSync(mgrAuthFile2, 'utf-8'));
    const mgrToken = mgrSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

    // This shared test environment has accumulated many staff accounts over
    // a long session, including several genuine exact-name duplicates
    // (confirmed live -- "E2E Audit Target" belongs to more than one real
    // account) -- a name-based row lookup needs a name that's actually
    // unique, not just any active staff member.
    const accounts = await fetch(`${BASE}/auth/accounts`, { headers: { Authorization: `Bearer ${mgrToken}` } }).then((r) => r.json());
    const eligible = accounts.data.filter((a) => a.is_active && (a.role_id === 2 || a.role_id === 3));
    const nameCounts = {};
    eligible.forEach((a) => { nameCounts[a.name] = (nameCounts[a.name] || 0) + 1; });
    const staffMember = eligible.find((a) => nameCounts[a.name] === 1);
    expect(staffMember).toBeTruthy();
    const staffId = staffMember.user_id;

    // Setup (not under test): a real, known schedule + attendance record,
    // set through a separate Manager session via the real endpoints.
    const setRes = await fetch(`${BASE}/staff/schedule/${staffId}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${mgrToken}` },
      body: JSON.stringify({ day_of_week: 2, shift_start: '09:15', shift_end: '17:45', is_day_off: false }),
    }).then((r) => r.json());
    expect(setRes.success).toBe(true);

    const attendanceDate = new Date().toISOString().slice(0, 10);
    const markRes = await fetch(`${BASE}/staff/attendance/${staffId}/mark`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${mgrToken}` },
      body: JSON.stringify({ date: attendanceDate, status: 'on_time', clock_in: '09:15', clock_out: '17:45' }),
    }).then((r) => r.json());
    expect(markRes.success).toBe(true);
    // Real GET echoes a full ISO timestamp for clock_in/out (confirmed
    // live), rendered raw with no reformatting -- assert on that, not a
    // prettified time, since that's what Front Desk's screen actually shows.
    const realClockIn = markRes.data.clock_in;

    // The real feature under test: Front Desk's own session, viewing this
    // exact staff member's profile through the real UI.
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await page.reload();
    await page.getByRole('button', { name: 'Staff', exact: true }).click({ timeout: 15000 });
    await page.waitForTimeout(1200);
    // Manager's own Staff list has accumulated enough real accounts that
    // 10s is no longer reliable headroom to find one by name.
    const row = page.locator('.dashboard-table__row').filter({ has: page.getByRole('cell', { name: staffMember.name, exact: true }) });
    await expect(row).toBeVisible({ timeout: 20000 });
    await row.getByRole('button', { name: 'View Details' }).click();
    await page.waitForTimeout(1500);

    await expect(page.getByText('9:15 AM – 5:45 PM')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(realClockIn)).toBeVisible({ timeout: 10000 });
  });
});
