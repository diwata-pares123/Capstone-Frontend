const { listAuditLog } = require('../../src/services/auditLogService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('auditLogService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  const hasWriter = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );

  (hasWriter ? it : it.skip)('lets Business Owner/Manager read the real audit log', async () => {
    const writer = accounts.businessOwner || accounts.manager;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const res = await listAuditLog({ token: writer.accessToken, page_size: 50 });
    expect(res.success).toBe(true);
    expect(Array.isArray(res.data)).toBe(true);
  });

  // Front Desk is staff but not Business Owner/Manager -- /audit-log is
  // @Roles(1, 5) only (confirmed earlier this session), so this is a real
  // negative test, not just a skipped one, whenever a Front Desk credential
  // is available.
  const hasFrontDesk = Boolean(process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD);
  (hasFrontDesk ? it : it.skip)('rejects Front Desk with a clean 403, not silent data', async () => {
    if (!accounts.frontDesk) throw new Error('FRONT_DESK_TEST_* was set but login failed during global setup -- check the credentials.');
    await expect(listAuditLog({ token: accounts.frontDesk.accessToken })).rejects.toMatchObject({ status: 403 });
  });
});
