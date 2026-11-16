// Phase 8: a genuine cross-view round trip for Facility Care tasks --
// Front Desk creates a real task, Attendant/Groomer marks it done through
// the real UI, and Front Desk's OWN view (a separate browser session,
// reloaded fresh) reflects that completion. Both roles share the exact
// same FacilityCarePage.jsx component (confirmed in source: both
// FrontdeskView.jsx and GrommerAttendantView.jsx render it), so this is a
// real check that an action taken as one role is actually visible to a
// different role afterward -- not just that the backend recorded it.
//
// The existing attendantMarkTask.spec.js already covers "Attendant marks a
// task done" in isolation, ground-truthed against the backend's own
// /facility/care-completions endpoint -- it does NOT confirm any other
// role's UI reflects that completion. This file closes that gap.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const attendantAuthFile = path.join(__dirname, '.auth', 'attendant.json');

test('a task Front Desk creates and an Attendant marks done through the real UI shows as done back on Front Desk\'s own view', async ({ browser }) => {
  // GAP FIX: no explicit timeout here before meant this test ran on
  // Playwright's 30s default, which is no longer enough on its own even
  // before widening the inner assertions below.
  test.setTimeout(90000);
  test.skip(!fs.existsSync(fdAuthFile) || !fs.existsSync(attendantAuthFile), 'Front Desk / Attendant test credentials not available.');

  const fdSession = JSON.parse(fs.readFileSync(fdAuthFile, 'utf-8'));
  const fdToken = fdSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

  // ── 1. Front Desk creates a real task through the real "Add task" UI,
  //       not a raw API call -- proves that form still works, not just
  //       the completion side. ──
  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  await fdPage.goto('/');
  await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await fdPage.reload();
  await fdPage.getByText('Facility Care', { exact: true }).first().click();
  await fdPage.waitForTimeout(1500);

  const taskTitle = `Cross-View Task ${Date.now()}`;
  // GAP FIX: two different buttons share the exact text "Add task" -- the
  // toolbar button that opens the form and the form's own submit button --
  // so each needs its own scoped locator. The opener now lives in
  // FacilityCarePage.jsx's .fc-filters toolbar with a distinct .fc-add-btn
  // class (confirmed live in source; it's no longer inside .fc-panel-head),
  // which also uniquely distinguishes it from the form's plain .fc-btn submit.
  await fdPage.locator('.fc-add-btn').click();
  await fdPage.waitForTimeout(400);
  const form = fdPage.locator('form.fc-modal');
  await form.locator('.fc-input').first().fill(taskTitle);
  // Time field: today, a few minutes from now so it's neither "future"
  // (can't be marked done yet) nor "already past" in a confusing way.
  const now = new Date();
  now.setMinutes(now.getMinutes() + 2);
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  await form.locator('input[type="time"]').fill(hhmm);
  await form.getByRole('button', { name: 'Add task', exact: true }).click();
  await fdPage.waitForTimeout(1000);

  // GAP: a daily-recurring task appears once per day across the whole
  // week view, so an unscoped .fc-item locator matches 7 times -- scope
  // to .fc-day.today's own column specifically.
  const fdItem = fdPage.locator('.fc-day.today .fc-item', { hasText: taskTitle });
  await expect(fdItem).toBeVisible({ timeout: 15000 });
  await expect(fdItem).not.toHaveClass(/done/);
  await fdContext.close();

  // ── 2. Ground truth: a real task now exists for today ──
  const todayRes = await fetch(`${BASE}/facility/care-tasks`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  const createdTask = todayRes.data.find((t) => t.title === taskTitle);
  expect(createdTask).toBeTruthy();

  // ── 3. Attendant/Groomer marks it done through the real UI, a
  //       completely separate browser session/role ──
  const attendantContext = await browser.newContext({ storageState: attendantAuthFile });
  const attendantPage = await attendantContext.newPage();
  await attendantPage.goto('/');
  await attendantPage.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await attendantPage.reload();
  await attendantPage.getByText('Facility Care', { exact: true }).first().click();
  await attendantPage.waitForTimeout(1500);

  const attendantItem = attendantPage.locator('.fc-day.today .fc-item', { hasText: taskTitle });
  await expect(attendantItem).toBeVisible({ timeout: 15000 });
  await attendantItem.locator('.fc-done-btn').click();
  await attendantPage.waitForTimeout(400);
  // The click opens a confirm modal (ConfirmModal, shared component) --
  // confirm it. confirmText is exactly "Mark Done" for a not-yet-done task.
  await attendantPage.getByRole('button', { name: 'Mark Done', exact: true }).click();
  await expect(attendantItem).toHaveClass(/done/, { timeout: 15000 });
  await attendantContext.close();

  // ── 4. The actual point of this test: Front Desk opens a FRESH session
  //       and sees the SAME task marked done -- not just their own memory
  //       of having created it, a different role's action reflected back. ──
  const fdContext2 = await browser.newContext({ storageState: fdAuthFile });
  const fdPage2 = await fdContext2.newPage();
  await fdPage2.goto('/');
  await fdPage2.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await fdPage2.reload();
  await fdPage2.getByText('Facility Care', { exact: true }).first().click();
  await fdPage2.waitForTimeout(1500);

  const fdItem2 = fdPage2.locator('.fc-day.today .fc-item', { hasText: taskTitle });
  await expect(fdItem2).toBeVisible({ timeout: 15000 });
  await expect(fdItem2).toHaveClass(/done/, { timeout: 15000 });
  await expect(fdItem2.locator('.fc-done-btn')).toHaveText(/Done/);
  await fdContext2.close();
});
