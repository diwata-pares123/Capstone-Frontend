const { login, signup } = require('../../src/services/authService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('authService (Phase 1 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  it('logs in the shared Pet Owner test account with a real access token', async () => {
    const res = await login({ email: accounts.petOwnerA.email, password: accounts.petOwnerA.password });
    expect(res.success).toBe(true);
    expect(res.data.access_token).toEqual(expect.any(String));
    expect(res.data.user.role_id).toBe(4);
  });

  it('rejects a wrong password cleanly instead of throwing an unhandled shape', async () => {
    await expect(
      login({ email: accounts.petOwnerA.email, password: 'definitely-wrong-password' })
    ).rejects.toMatchObject({ status: expect.any(Number) });
  });

  // GAP FIX (security, backend): public signup used to accept an arbitrary
  // role_id and create e.g. a Business Owner account for anyone. It's now
  // hardcoded to Pet Owner (4) server-side no matter what's sent. Encoding
  // this as a permanent test, not just something verified once by hand.
  it('signs up a brand-new account and always assigns role_id 4, regardless of what is requested', async () => {
    const email = `fe-it-signup-${Date.now()}@mailinator.com`;
    const res = await signup({ email, password: 'TestPass123!', name: 'Signup Test', role_id: 1 });
    expect(res.success).toBe(true);

    const loginRes = await login({ email, password: 'TestPass123!' });
    expect(loginRes.data.user.role_id).toBe(4);
  });
});
