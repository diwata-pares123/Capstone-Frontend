// Manual staff (re)assignment was fully built (Front Desk/Manager's "Staff
// Assignments" tab, pick a staff member from a real dropdown, inline
// edit/unassign) but only ever wrote to a local, per-browser store
// (staffAssignmentStore) -- the real booking's assigned_staff_id never
// changed, so an assignment made on one Front Desk computer was invisible
// to anyone else: another Front Desk session, Manager, or the actual
// Attendant/Groomer. Real PATCH booking/manage/:id/assign-staff is now
// wired in.
//
// This test proves the real cross-view loop: Front Desk assigns a real
// staff member to a real booking through the real UI -> that staff
// member's own profile page (a completely separate screen, reading a
// completely separate endpoint -- GET /staff/assignments/:staff_id) shows
// the pet under "Designated Customers & Pets" -> unassigning removes it
// there too. Booking creation/confirmation is setup (already covered
// elsewhere), done via direct API calls so this test focuses on the
// assignment mechanism itself.
//
// GAP FIX: GET /staff/assignments/:staff_id used to 403 for Front Desk's
// own role (confirmed live), even though Front Desk's own "Staff" tab
// renders the same ManagerStaffProfilePage.jsx that calls it -- the card
// just silently rendered empty. Backend has since widened that one
// endpoint's roles to include Front Desk (confirmed live: Pet Owner still
// gets 403, nothing else changed), so this cross-view check now stays on
// Front Desk's own session throughout, instead of needing a separate
// Manager session as a workaround.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');

// GAP FIX: GET /booking/manage/list now hard-caps page_size at 500
// server-side (an unbounded page_size was fanning out into 40-60+
// concurrent lookup queries per request as the real table grew past 3,400
// rows -- that's what caused the 20+ second waits and intermittent 500s
// this suite hit at page_size >= 1000). A single oversized request was
// never actually safe, it just happened to work before this cap made it
// explicit -- real pagination instead, page by page, until the target
// booking is found or pages run out.
async function findBookingById(token, bookingId) {
  for (let page = 1; page <= 20; page += 1) {
    const list = await fetch(`${BASE}/booking/manage/list?page_size=500&page=${page}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const found = list.bookings?.find((b) => b.booking_id === bookingId);
    if (found) return found;
    if (!list.bookings?.length || page >= (list.pagination?.total_pages || 1)) break;
  }
  return undefined;
}

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('Front Desk assigns a real staff member to a confirmed booking through the UI; the staff member\'s own profile reflects it, and unassigning removes it there too', async ({ browser }) => {
  // Front Desk's own booking/staff lists refetch thousands of real rows
  // with no server-side date filter on every tab switch (documented,
  // pre-existing slowness, confirmed to settle in ~10-20s per step) --
  // this test switches tabs 4 times, so it needs real headroom.
  test.setTimeout(360000);
  test.skip(!fs.existsSync(petOwnerAuthFile) || !fs.existsSync(fdAuthFile), 'Pet Owner / Front Desk test credentials not available.');

  const poToken = readToken(petOwnerAuthFile);
  const fdToken = readToken(fdAuthFile);

  // ── Setup (not under test): a real pet, a real confirmed booking ──
  const petName = `Reassign Test Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  // A date range well outside other tests' random 2-11-months-ahead window
  // to reduce collisions, with a retry loop over day+time combos for the
  // real unique_booking_slot constraint (one booking per exact
  // date+time+service_type, system-wide) -- same fix this suite's other
  // booking tests already apply to this same constraint.
  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 500 + attempt);
    const bookingDate = d.toISOString().slice(0, 10);
    const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(submitRes.success).toBe(true);

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);

  // Confirming a booking auto-assigns a real staff member immediately (the
  // backend's own "auto-balanced pick", confirmed live) -- a confirmed
  // booking is never actually unassigned in practice, so the real UI flow
  // under test is overriding that auto-pick via the edit/pencil button, not
  // the plain "Assign staff" dropdown (which only ever renders for a row
  // that has no staff at all).
  let autoAssignedId;
  await expect(async () => {
    const booking = await findBookingById(fdToken, bookingId);
    expect(booking?.assigned_staff_id).toBeTruthy();
    autoAssignedId = booking.assigned_staff_id;
  }).toPass({ timeout: 60000 });

  // A real, active Attendant/Groomer (role_id 3) DIFFERENT from the
  // auto-pick, so the reassignment is a genuine change -- fetched live, not
  // hardcoded, so this doesn't depend on which test accounts happen to
  // exist on a given run.
  const accountsRes = await fetch(`${BASE}/auth/accounts`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  const groomer = accountsRes.data.find((a) => a.role_id === 3 && a.is_active && a.user_id !== autoAssignedId);
  expect(groomer).toBeTruthy();

  // ── The real feature under test: assign through the real UI ──
  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.getByRole('button', { name: /^Staff Assignments/ }).click({ timeout: 20000 });
    await fdPage.waitForTimeout(1500);

    // Real data volume has grown enough that even the previous 60s
    // headroom (already widened once for this same documented slowness)
    // is no longer reliable.
    const row = fdPage.locator('tr', { hasText: petName });
    await expect(row).toBeVisible({ timeout: 90000 });
    await row.getByLabel(/Edit assignment/).click({ timeout: 10000 });
    await row.locator('.custom-select__trigger').click({ timeout: 10000 });
    await row.locator('.custom-select__option').filter({ hasText: new RegExp(`^${groomer.name}$`) }).click({ timeout: 10000 });
    await row.getByRole('button', { name: 'Save' }).click({ timeout: 10000 });
    await fdPage.waitForTimeout(1500);

    // Ground truth: the real booking's assigned_staff_id actually changed.
    await expect(async () => {
      const booking = await findBookingById(fdToken, bookingId);
      expect(booking).toBeTruthy();
      expect(booking.assigned_staff_id).toBe(groomer.user_id);
    }).toPass({ timeout: 60000 });

    // Cross-view: the assigned staff member's OWN profile page (a separate
    // screen, reading a separate endpoint, GET /staff/assignments/:id)
    // shows this pet -- same Front Desk session, now that the backend
    // allows this role to call that endpoint.
    await fdPage.getByRole('button', { name: 'Staff', exact: true }).click({ timeout: 20000 });
    await fdPage.waitForTimeout(1500);
    const staffRow = fdPage.locator('tr', { hasText: groomer.name });
    await expect(staffRow).toBeVisible({ timeout: 20000 });
    await staffRow.getByRole('button', { name: 'View Details' }).click({ timeout: 10000 });
    await fdPage.waitForTimeout(1500);
    await expect(fdPage.getByText(petName)).toBeVisible({ timeout: 20000 });

    // Unassign through the real UI.
    await fdPage.getByRole('button', { name: /^Staff Assignments/ }).click({ timeout: 20000 });
    await fdPage.waitForTimeout(1500);
    const assignedRow = fdPage.locator('tr', { hasText: petName });
    await assignedRow.getByLabel(/Edit assignment/).click({ timeout: 10000 });
    await assignedRow.locator('.custom-select__trigger').click({ timeout: 10000 });
    await assignedRow.locator('.custom-select__option--placeholder').click({ timeout: 10000 });
    await assignedRow.getByRole('button', { name: 'Save' }).click({ timeout: 10000 });
    await fdPage.waitForTimeout(1500);

    await expect(async () => {
      const booking = await findBookingById(fdToken, bookingId);
      expect(booking?.assigned_staff_id).toBeFalsy();
    }).toPass({ timeout: 60000 });

    // Cross-view again: the staff profile no longer shows this pet.
    await fdPage.getByRole('button', { name: 'Staff', exact: true }).click({ timeout: 20000 });
    await fdPage.waitForTimeout(1500);
    const staffRow2 = fdPage.locator('tr', { hasText: groomer.name });
    await staffRow2.getByRole('button', { name: 'View Details' }).click({ timeout: 10000 });
    await fdPage.waitForTimeout(1500);
    await expect(fdPage.getByText(petName)).toHaveCount(0);
  } finally {
    await fdContext.close();
  }
});

// GAP FIX: PATCH booking/manage/:id/assign-staff was @Roles(2) (Front Desk
// only) -- a real, confirmed-live 403 for Manager, even though
// ManagerView.jsx already rendered this exact same interactive tab with a
// real onAssign handler wired to this same endpoint ("Manager assigns
// staff too (role matrix: Task Assignation)" per its own code comment).
// Resolved as a deliberate product decision, not a bug to hide: backend
// widened the role guard to @Roles(2, 5) -- confirmed live, Manager now
// gets a real 200, Front Desk unaffected, Pet Owner still correctly 403.
// No FE code changed for this fix; this test exists purely to lock in the
// behavior change itself, so a future accidental narrowing of the role
// guard shows up here instead of silently reintroducing the 403.
test('Manager assigns a real staff member to a confirmed booking through the real UI -- regression test for the role-guard gap that used to 403 this exact same action', async ({ browser }) => {
  test.setTimeout(240000);
  test.skip(!fs.existsSync(petOwnerAuthFile) || !fs.existsSync(fdAuthFile) || !fs.existsSync(mgrAuthFile), 'Pet Owner / Front Desk / Manager test credentials not available.');

  const poToken = readToken(petOwnerAuthFile);
  const fdToken = readToken(fdAuthFile);
  const mgrToken = readToken(mgrAuthFile);

  const petName = `Manager Reassign Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  const petId = petRes.pet_id;

  const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  let submitRes;
  let bookingId;
  for (let attempt = 0; attempt < 8 && !bookingId; attempt += 1) {
    const d = new Date();
    d.setDate(d.getDate() + 600 + attempt); // outside other tests' window to avoid slot collisions
    const bookingDate = d.toISOString().slice(0, 10);
    const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
    submitRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
      body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
    }).then((r) => r.json());
    if (submitRes.success) bookingId = submitRes.booking_id;
  }
  expect(submitRes.success).toBe(true);

  const confirmRes = await fetch(`${BASE}/booking/manage/${bookingId}/confirm`, { method: 'PATCH', headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  expect(confirmRes.success).toBe(true);

  let autoAssignedId;
  await expect(async () => {
    const booking = await findBookingById(fdToken, bookingId);
    expect(booking?.assigned_staff_id).toBeTruthy();
    autoAssignedId = booking.assigned_staff_id;
  }).toPass({ timeout: 60000 });

  const accountsRes = await fetch(`${BASE}/auth/accounts`, { headers: { Authorization: `Bearer ${fdToken}` } }).then((r) => r.json());
  const groomer = accountsRes.data.find((a) => a.role_id === 3 && a.is_active && a.user_id !== autoAssignedId);
  expect(groomer).toBeTruthy();

  // ── The real feature under test: Manager overrides the auto-pick ──
  const mgrContext = await browser.newContext({ storageState: mgrAuthFile });
  const mgrPage = await mgrContext.newPage();
  try {
    await mgrPage.goto('/');
    await mgrPage.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await mgrPage.reload();
    await mgrPage.getByRole('button', { name: /^Staff Assignments/ }).click({ timeout: 20000 });
    await mgrPage.waitForTimeout(1500);

    const row = mgrPage.locator('tr', { hasText: petName });
    await expect(row).toBeVisible({ timeout: 60000 });
    await row.getByLabel(/Edit assignment/).click({ timeout: 10000 });
    await row.locator('.custom-select__trigger').click({ timeout: 10000 });
    await row.locator('.custom-select__option').filter({ hasText: new RegExp(`^${groomer.name}$`) }).click({ timeout: 10000 });
    await row.getByRole('button', { name: 'Save' }).click({ timeout: 10000 });
    await mgrPage.waitForTimeout(1500);

    // Ground truth: a real 200, not the real 403 this used to be.
    await expect(async () => {
      const booking = await findBookingById(fdToken, bookingId);
      expect(booking).toBeTruthy();
      expect(booking.assigned_staff_id).toBe(groomer.user_id);
    }).toPass({ timeout: 60000 });
  } finally {
    await mgrContext.close();
  }

  // Direct API ground truth too: Manager's own token gets a real 200, Pet
  // Owner's still correctly gets 403 -- confirms the role-guard widening is
  // scoped correctly, not accidentally opened to every role.
  const mgrDirect = await fetch(`${BASE}/booking/manage/${bookingId}/assign-staff`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${mgrToken}` },
    body: JSON.stringify({ staff_id: autoAssignedId }),
  });
  expect(mgrDirect.status).toBe(200);

  const poDirect = await fetch(`${BASE}/booking/manage/${bookingId}/assign-staff`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ staff_id: autoAssignedId }),
  });
  expect(poDirect.status).toBe(403);
});
