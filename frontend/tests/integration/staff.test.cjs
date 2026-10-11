const { getSchedule, getAttendance, getAssignments, setSchedule, markAttendance } = require('../../src/services/staffService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('staffService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // clockIn/clockOut are deliberately not tested here -- the real backend
  // endpoint works (confirmed live), but no page anywhere in the frontend
  // actually calls it. Not a FE/BE wiring gap to test around, a missing
  // feature to build first (logged for the consolidated fix pass).

  // Schedule/attendance history/assignments are @Roles(1, 5) -- Business
  // Owner, Manager only.
  const hasOwnerOrManager = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasOwnerOrManager ? it : it.skip)("lets Business Owner/Manager read a real staff member's schedule, attendance, and assignments", async () => {
    const reader = accounts.businessOwner || accounts.manager;
    const target = accounts.frontDesk || accounts.attendant || reader;
    if (!reader) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');

    const scheduleRes = await getSchedule({ token: reader.accessToken, staff_id: target.userId });
    expect(scheduleRes.success).toBe(true);

    const attendanceRes = await getAttendance({ token: reader.accessToken, staff_id: target.userId });
    expect(attendanceRes.success).toBe(true);

    const assignmentsRes = await getAssignments({ token: reader.accessToken, staff_id: target.userId });
    expect(assignmentsRes.success).toBe(true);
  });

  (hasOwnerOrManager ? it : it.skip)("lets Business Owner/Manager set a real staff member's weekly shift", async () => {
    const writer = accounts.businessOwner || accounts.manager;
    const target = accounts.frontDesk || accounts.attendant || writer;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');

    const res = await setSchedule({
      token: writer.accessToken,
      staff_id: target.userId,
      day_of_week: 1,
      shift_start: '08:00',
      shift_end: '17:00',
      is_day_off: false,
    });
    expect(res.success).toBe(true);
  });

  // markAttendance is @Roles(2, 5) -- Front Desk, Manager (not Business
  // Owner, unlike the read side above).
  const hasFrontDeskOrManager = Boolean(
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasFrontDeskOrManager ? it : it.skip)("lets Front Desk/Manager mark a real staff member's attendance", async () => {
    const writer = accounts.frontDesk || accounts.manager;
    const target = accounts.attendant || writer;
    if (!writer) throw new Error('FRONT_DESK_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');

    // A date far enough out that it can't collide with the target's own
    // real attendance history from today's test runs.
    const future = new Date();
    future.setDate(future.getDate() + 200 + Math.floor(Math.random() * 100));
    const res = await markAttendance({
      token: writer.accessToken,
      staff_id: target.userId,
      date: future.toISOString().slice(0, 10),
      status: 'on_leave',
    });
    expect(res.success).toBe(true);
  });
});
