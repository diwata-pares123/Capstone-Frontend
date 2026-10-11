// Phase 4: Attendant/Groomer's real "mark task done" flow, driven through
// the actual Dashboard checkbox. Creates its own dedicated daily task
// first (setup, via the real API -- also exercises createCareTask, one of
// the Section 7 coverage gaps) so the test doesn't depend on whatever
// today's real task list happens to contain.
//
// NOTE: the guest-item lend/return/clean/damage flow (AttendantInventoryView,
// the "Inventory" tab) is NOT covered here -- confirmed live that tab only
// renders when specialization === 'attendant' (GrommerAttendantView.jsx:
// `...(isGroomer ? [] : ['Inventory'])`), and the only real Attendant/
// Groomer test credential available has specialization: 'groomer'. Needs
// an actual attendant-specialization login to write and verify that part.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth', 'attendant.json');
test.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

test('Attendant/Groomer can mark a real care task done through the UI', async ({ page }) => {
  test.skip(!fs.existsSync(authFile), 'No Attendant/Groomer test credential available -- set ATTENDANT_TEST_EMAIL/PASSWORD.');

  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));

  // POST /facility/care-tasks is @Roles(2, 5) -- Front Desk/Manager only,
  // Attendant/Groomer can't create one (confirmed live: using the
  // Attendant's own token here 403s). Using Manager's stable credential
  // for setup only; the actual thing under test stays the Attendant's own
  // session marking it done via the real UI below.
  const envPath = path.join(__dirname, '..', '..', '.env.test');
  const envVars = {};
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const eq = line.indexOf('=');
    if (eq > 0) envVars[line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
  }
  const managerLogin = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: envVars.MANAGER_TEST_EMAIL, password: envVars.MANAGER_TEST_PASSWORD }),
  }).then((r) => r.json());
  const managerToken = managerLogin.data.access_token;

  const taskTitle = `E2E Daily Task ${Date.now()}`;
  const createRes = await fetch('http://localhost:3000/api/facility/care-tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${managerToken}` },
    body: JSON.stringify({
      type: 'feeding',
      title: taskTitle,
      area: 'Grooming Room',
      assignee: 'All Staff',
      time: '18:00',
      frequency: 'daily',
    }),
  }).then((r) => r.json());
  expect(createRes.success).toBe(true);

  await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await page.reload();

  const taskRow = page.locator('.grommer-task', { hasText: taskTitle });
  await expect(taskRow).toBeVisible({ timeout: 10000 });
  await expect(taskRow).not.toHaveClass(/completed/);

  await taskRow.locator('input[type="checkbox"]').check();
  await expect(taskRow).toHaveClass(/completed/, { timeout: 10000 });

  // Ground truth against the real backend.
  const today = new Date().toISOString().slice(0, 10);
  await expect(async () => {
    const res = await fetch(`http://localhost:3000/api/facility/care-completions?from=${today}&to=${today}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(res.success).toBe(true);
    const match = res.data.find((c) => c.task_id === createRes.data.task_id);
    expect(match).toBeTruthy();
  }).toPass({ timeout: 10000 });
});
