const { login, signup, changePassword } = require('../../src/services/authService.js');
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

  // POST /auth/change-password has no @Roles() gate -- any authenticated
  // user can change their own password. Uses a fresh disposable account,
  // never the stable shared ones, so this never locks anyone out.
  it('lets a user change their own password, then log in with the new one', async () => {
    const email = `fe-it-changepw-${Date.now()}@mailinator.com`;
    const oldPassword = 'TestPass123!';
    const newPassword = 'NewTestPass456!';
    await signup({ email, password: oldPassword, name: 'Change Password Test' });
    const loginRes = await login({ email, password: oldPassword });
    const token = loginRes.data.access_token;

    const changeRes = await changePassword({ token, current_password: oldPassword, new_password: newPassword });
    expect(changeRes.success).toBe(true);

    await expect(login({ email, password: oldPassword })).rejects.toMatchObject({ status: expect.any(Number) });
    const relogin = await login({ email, password: newPassword });
    expect(relogin.success).toBe(true);
  });
});
