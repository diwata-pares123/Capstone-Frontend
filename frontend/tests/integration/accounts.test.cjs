const { createAccount, listAccounts, deactivateAccount, reactivateAccount } = require('../../src/services/accountsService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('accountsService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // Staff account management is Business Owner/Manager only -- can't be
  // self-signed-up (see global-setup.cjs). Set BUSINESS_OWNER_TEST_* or
  // MANAGER_TEST_* to run this.
  const hasWriter = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasWriter ? it : it.skip)('lets Business Owner/Manager create, list, deactivate, and reactivate a real staff account', async () => {
    const writer = accounts.businessOwner || accounts.manager;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const token = writer.accessToken;
    const email = `fe-it-newstaff-${Date.now()}@mailinator.com`;

    const createRes = await createAccount({
      token,
      email,
      password: 'TestPass123!',
      name: 'FE Integration New Staff',
      role_id: 2, // Front Desk
    });
    expect(createRes.success).toBe(true);
    const userId = createRes.data.user_id;

    const listRes = await listAccounts({ token, search: email });
    expect(listRes.success).toBe(true);
    expect(listRes.data.some((a) => a.user_id === userId)).toBe(true);

    const deactivateRes = await deactivateAccount({ token, user_id: userId });
    expect(deactivateRes.success).toBe(true);

    const reactivateRes = await reactivateAccount({ token, user_id: userId });
    expect(reactivateRes.success).toBe(true);
  });
});
