// AI verification of attendant Live Update photos (D4 of the shared
// cross-repo plan). Backend routes (tracking/live-updates/ai-check/*) were
// not deployed yet as of writing this -- confirmed against the finalized
// contract, not guessed. This CANNOT pass until Capstone-Backend ships
// them; it documents the exact real-gateway behavior expected once it
// does, same role/shape discipline as every other integration test here.
//
// D5: these routes are @Roles(1,2) (settings PUT is @Roles(1) only) --
// Business Owner and Front Desk only. A Pet Owner/Attendant token must get
// a real 403, matching authorizationBoundary.test.cjs's own convention.
const {
  getPhotoCheckSettings, updatePhotoCheckSettings, getPhotoChecksQueue, reviewPhotoCheck, getPhotoChecksReport,
} = require('../../src/services/photoChecksService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('photoChecksService (AI photo check -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  const hasFrontDesk = Boolean(process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD);
  const hasBusinessOwner = Boolean(process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD);
  const hasManager = Boolean(process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD);

  (hasBusinessOwner ? it : it.skip)('lets Business Owner read and change the check mode', async () => {
    const token = accounts.businessOwner.accessToken;
    const before = await getPhotoCheckSettings({ token });
    expect(['off', 'shadow', 'on']).toContain(before.mode);

    // Round-trips back to the mode it started on -- never leaves shared
    // backend state (which every other suite's live data flows through)
    // changed by this test.
    const updateRes = await updatePhotoCheckSettings({ token, mode: before.mode });
    expect(updateRes.success).toBe(true);
  });

  (hasFrontDesk ? it : it.skip)('lets Front Desk read (but not change) the check mode', async () => {
    const token = accounts.frontDesk.accessToken;
    const res = await getPhotoCheckSettings({ token });
    expect(['off', 'shadow', 'on']).toContain(res.mode);

    await expect(updatePhotoCheckSettings({ token, mode: 'shadow' })).rejects.toMatchObject({ status: 403 });
  });

  (hasFrontDesk ? it : it.skip)('lets Front Desk read the photo checks queue', async () => {
    const token = accounts.frontDesk.accessToken;
    const res = await getPhotoChecksQueue({ token });
    const rows = Array.isArray(res) ? res : res?.data;
    expect(Array.isArray(rows)).toBe(true);
  });

  (hasBusinessOwner ? it : it.skip)('lets Business Owner read the photo checks queue and the report', async () => {
    const token = accounts.businessOwner.accessToken;
    const queueRes = await getPhotoChecksQueue({ token });
    const rows = Array.isArray(queueRes) ? queueRes : queueRes?.data;
    expect(Array.isArray(rows)).toBe(true);

    // Shape of /report isn't documented in the contract -- only asserting
    // it resolves without error, not any specific field.
    await expect(getPhotoChecksReport({ token })).resolves.toBeTruthy();
  });

  it("rejects a Pet Owner token reading the check mode (D5: roles 3/4/5 never see this)", async () => {
    const token = accounts.petOwnerA.accessToken;
    await expect(getPhotoCheckSettings({ token })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects a Pet Owner token reading the photo checks queue', async () => {
    const token = accounts.petOwnerA.accessToken;
    await expect(getPhotoChecksQueue({ token })).rejects.toMatchObject({ status: 403 });
  });

  (hasManager ? it : it.skip)('rejects a Manager token reading the check mode (D5: Business Owner only among the two owner-ish roles)', async () => {
    const token = accounts.manager.accessToken;
    await expect(getPhotoCheckSettings({ token })).rejects.toMatchObject({ status: 403 });
  });
});
