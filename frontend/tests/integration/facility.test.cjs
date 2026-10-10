const { listCareTasks, listCareCompletions, setCareCompletion } = require('../../src/services/facilityService.js');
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
});
