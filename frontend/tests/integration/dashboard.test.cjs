const { getExecutiveStats } = require('../../src/services/dashboardService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('dashboardService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  const hasBO = Boolean(process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD);
  (hasBO ? it : it.skip)('lets Business Owner read the real executive stats, including financials', async () => {
    if (!accounts.businessOwner) throw new Error('BUSINESS_OWNER_TEST_* was set but login failed during global setup -- check the credentials.');
    const now = new Date();
    const res = await getExecutiveStats({ token: accounts.businessOwner.accessToken, month: now.getMonth() + 1, year: now.getFullYear() });
    expect(res.success).toBe(true);
    expect(Array.isArray(res.revenue_breakdown)).toBe(true);
  });

  // RESOLVED (was flagged as a gap in the Pawsitive Test Architecture
  // artifact, Section 4): POST /dashboard/executive used to be @Roles(1)
  // only. Re-reading qr-tracking.controller.ts now shows @Roles(1, 5) --
  // Manager is allowed, just with financial specifics (monthly_revenue_
  // trend/revenue_breakdown/top_products) redacted to empty arrays, kept
  // Business-Owner-only per the endpoint's own doc comment. Confirmed live:
  // same real request, BO gets populated arrays, Manager gets empty ones.
  const hasManager = Boolean(process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD);
  (hasManager ? it : it.skip)('lets Manager read operational stats, with financial specifics redacted', async () => {
    if (!accounts.manager) throw new Error('MANAGER_TEST_* was set but login failed during global setup -- check the credentials.');
    const now = new Date();
    const res = await getExecutiveStats({ token: accounts.manager.accessToken, month: now.getMonth() + 1, year: now.getFullYear() });
    expect(res.success).toBe(true);
    expect(res.overview).toBeTruthy();
    expect(res.revenue_breakdown).toEqual([]);
    expect(res.top_products).toEqual([]);
  });
});
