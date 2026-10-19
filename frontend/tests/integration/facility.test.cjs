const { listCareTasks, listCareCompletions, setCareCompletion, createCareTask, updateCareTask, deleteCareTask, getBelongings, saveBelongings } = require('../../src/services/facilityService.js');
const { registerPet } = require('../../src/services/qrTrackingService.js');
const { submitBooking, confirmBooking } = require('../../src/services/bookingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('facilityService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // @Roles(2, 3, 5) on every care-tasks/care-completions endpoint -- Front
  // Desk, Attendant/Groomer, Manager. Business Owner (1) is deliberately
  // NOT included (confirmed via facility.controller.ts), unlike most other
  // staff endpoints, so a BO-only credential can't run this test.
  const hasFacilityStaff = Boolean(
    (process.env.ATTENDANT_TEST_EMAIL && process.env.ATTENDANT_TEST_PASSWORD) ||
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );

  (hasFacilityStaff ? it : it.skip)('lets staff list real care tasks and mark one complete for today', async () => {
    const staff = accounts.attendant || accounts.frontDesk || accounts.manager;
    if (!staff) throw new Error('A staff test credential was set but login failed during global setup -- check it.');
    const token = staff.accessToken;

    const tasksRes = await listCareTasks({ token });
    expect(tasksRes.success).toBe(true);
    if (!tasksRes.data?.length) {
      throw new Error('No real care tasks exist to mark complete -- seed at least one before running this test.');
    }
    const task = tasksRes.data[0];
    const today = new Date().toISOString().slice(0, 10);

    const setRes = await setCareCompletion({ token, task_id: task.task_id, date: today, done: true });
    expect(setRes.success).toBe(true);

    const completionsRes = await listCareCompletions({ token, from: today, to: today });
    expect(completionsRes.success).toBe(true);
  });

  // create/update/delete care-tasks are @Roles(2, 5) specifically -- Front
  // Desk, Manager only (NOT Attendant/Groomer, unlike the read side above).
  const hasFrontDeskOrManager = Boolean(
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasFrontDeskOrManager ? it : it.skip)('lets Front Desk/Manager create, update, and delete a real care task', async () => {
    const staff = accounts.frontDesk || accounts.manager;
    if (!staff) throw new Error('FRONT_DESK_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const token = staff.accessToken;

    const createRes = await createCareTask({
      token,
      type: 'sanitation',
      title: `FE Integration Care Task ${Date.now()}`,
      area: 'Lobby',
      assignee: 'All Staff',
      time: '17:00',
      frequency: 'daily',
    });
    expect(createRes.success).toBe(true);
    const taskId = createRes.data.task_id;

    const updateRes = await updateCareTask({
      token,
      task_id: taskId,
      type: 'sanitation',
      title: 'Updated FE Integration Care Task',
      area: 'Lobby',
      assignee: 'All Staff',
      time: '17:30',
      frequency: 'daily',
    });
    expect(updateRes.success).toBe(true);
    expect(updateRes.data.title).toBe('Updated FE Integration Care Task');

    const deleteRes = await deleteCareTask({ token, task_id: taskId });
    expect(deleteRes.success).toBe(true);
  });

  // GET belongings is @Roles(2, 3) -- Front Desk, Attendant/Groomer. PUT
  // (save) is @Roles(2) -- Front Desk only. Needs a real confirmed booking;
  // this is also the exact endpoint with the live "invalid uuid" 500 found
  // during the Front Desk E2E debugging (Section 7) -- using a real UUID
  // booking_id here, not the small-int ones that triggered that bug.
  const hasFrontDesk = Boolean(process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD);
  (hasFrontDesk ? it : it.skip)("lets Front Desk record and read a real booking's belongings", async () => {
    if (!accounts.frontDesk) throw new Error('FRONT_DESK_TEST_* was set but login failed during global setup -- check the credentials.');
    const token = accounts.frontDesk.accessToken;

    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration Belongings Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 2,
      weight: 9,
      sex: 'Male',
    });
    const daysOut = 2 + Math.floor(Math.random() * 300);
    const date = new Date();
    date.setDate(date.getDate() + daysOut);
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petRes.pet_id,
      service_type: 'grooming',
      booking_date: date.toISOString().slice(0, 10),
      time_slot: '10:00',
      total_price: 500, // GAP FIX: now required by the backend (400 without it).
    });
    await confirmBooking({ token, booking_id: submitRes.booking_id });

    const saveRes = await saveBelongings({
      token,
      booking_id: submitRes.booking_id,
      basket: 'A',
      items: ['Leash', 'Food bowl'],
      note: 'FE integration test belongings.',
    });
    expect(saveRes.success).toBe(true);
    expect(saveRes.data.basket).toBe('A');

    const getRes = await getBelongings({ token, booking_id: submitRes.booking_id });
    expect(getRes.success).toBe(true);
    expect(getRes.data.items).toContain('Leash');
  });
});
