const { getReportsSummary } = require('../../src/services/reportsService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

// Covers reportsService.js's getReportsSummary, the real service wrapper
// SummaryReportsPage.jsx now calls instead of computing all 7 metric
// categories client-side from whatever bookings/inventory it happened to
// already have loaded.
describe('reportsService (real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  const hasBO = Boolean(process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD);
  (hasBO ? it : it.skip)('lets Business Owner read the real summary for every period', async () => {
    if (!accounts.businessOwner) throw new Error('BUSINESS_OWNER_TEST_* was set but login failed during global setup -- check the credentials.');
    for (const period of ['week', 'month', 'lastMonth', 'all']) {
      const res = await getReportsSummary({ token: accounts.businessOwner.accessToken, period });
      expect(res.success).toBe(true);
      expect(res.period).toBe(period);
      for (const key of ['bookings', 'cash', 'operations', 'inventory']) {
        expect(res[key]).toBeTruthy();
      }
      expect(typeof res.waivers_pending).toBe('number');
    }
  }, 60000);

  const hasManager = Boolean(process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD);
  (hasManager ? it : it.skip)('lets Manager read the real summary too', async () => {
    if (!accounts.manager) throw new Error('MANAGER_TEST_* was set but login failed during global setup -- check the credentials.');
    const res = await getReportsSummary({ token: accounts.manager.accessToken, period: 'month' });
    expect(res.success).toBe(true);
  }, 30000);

  it('rejects a Pet Owner (Manager/Business Owner only)', async () => {
    // apiClient throws on a non-2xx response (status/message/data), it
    // never returns a {success: false} object -- confirmed via source.
    await expect(
      getReportsSummary({ token: accounts.petOwnerA.accessToken, period: 'month' }),
    ).rejects.toMatchObject({ status: 403 });
  });
});
