const { getSchedule, getAttendance, clockIn, clockOut, getAssignments } = require('../../src/services/staffService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('staffService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // Clock-in/out is @Roles(2, 3, 5) -- Front Desk, Attendant/Groomer,
  // Manager, for themselves only (Business Owner is NOT included,
  // confirmed via staff.controller.ts).
  const hasShiftStaff = Boolean(
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.ATTENDANT_TEST_EMAIL && process.env.ATTENDANT_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  // Uses the stable, shared staff accounts (not a disposable per-run one),
  // and the real backend only allows one clock-in per calendar day per
  // staff member -- so re-running this suite twice in the same day hits a
  // real, expected 409 ("Already clocked in today."), not a bug. Treating
  // that 409 as an acceptable pre-existing state rather than a failure.
  (hasShiftStaff ? it : it.skip)('lets a staff member clock in and out for themselves', async () => {
    const staff = accounts.frontDesk || accounts.attendant || accounts.manager;
    if (!staff) throw new Error('A shift-staff test credential was set but login failed during global setup -- check it.');

    let alreadyClockedIn = false;
    try {
      const clockInRes = await clockIn({ token: staff.accessToken });
      expect(clockInRes.success).toBe(true);
    } catch (err) {
      if (err?.status === 409) {
        alreadyClockedIn = true;
      } else {
        throw err;
      }
    }

    try {
      const clockOutRes = await clockOut({ token: staff.accessToken });
      expect(clockOutRes.success).toBe(true);
    } catch (err) {
      // Already clocked out earlier today (e.g. a prior run) is also an
      // acceptable pre-existing state, same reasoning as clock-in above.
      if (err?.status !== 409) throw err;
      expect(alreadyClockedIn).toBe(true);
    }
  });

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
});
