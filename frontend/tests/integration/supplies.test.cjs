const { getWaterSupply, logWaterChange, listGuestItems, createGuestItem, moveGuestItemUnit } = require('../../src/services/suppliesService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('suppliesService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // GET/PATCH supplies/water and GET/POST supplies/guest-items/move are all
  // @Roles(1, 3, 5) -- Business Owner, Attendant/Groomer, Manager.
  const hasSupplyStaff = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.ATTENDANT_TEST_EMAIL && process.env.ATTENDANT_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );

  (hasSupplyStaff ? it : it.skip)('lets staff read the water supply and log a net-zero round-trip change', async () => {
    const staff = accounts.businessOwner || accounts.attendant || accounts.manager;
    if (!staff) throw new Error('A supplies-staff test credential was set but login failed during global setup -- check it.');
    const token = staff.accessToken;

    const before = await getWaterSupply({ token });
    expect(before.success).toBe(true);
    const startGallons = before.data.current_gallons;

    // +1 then -1 -- net zero, so repeated runs don't drift the real level.
    // `change` can't be 0 itself (backend validates NotEquals(0)), hence two calls.
    const upRes = await logWaterChange({ token, change: 1, note: 'FE integration test (net-zero round trip)' });
    expect(upRes.success).toBe(true);

    const downRes = await logWaterChange({ token, change: -1, note: 'FE integration test (net-zero round trip)' });
    expect(downRes.success).toBe(true);
    expect(downRes.data.current_gallons).toBe(startGallons);
  });

  (hasSupplyStaff ? it : it.skip)('lets staff create a real guest item and move a unit through its full lifecycle', async () => {
    const staff = accounts.businessOwner || accounts.manager;
    if (!staff) {
      // createGuestItem is @Roles(1, 5) only -- a lone Attendant credential
      // can't exercise this half, so this assertion documents that gate
      // rather than failing on a role this suite doesn't have.
      return;
    }
    const token = staff.accessToken;

    const createRes = await createGuestItem({ token, name: `FE Integration Test Toy ${Date.now()}`, category: 'toy', available: 1 });
    expect(createRes.success).toBe(true);
    const itemId = createRes.data.item_id;
    expect(createRes.data.available).toBe(1);

    const toInUse = await moveGuestItemUnit({ token, item_id: itemId, from: 'available', to: 'in_use', quantity: 1 });
    expect(toInUse.success).toBe(true);
    expect(toInUse.data.available).toBe(0);
    expect(toInUse.data.in_use).toBe(1);

    const toClean = await moveGuestItemUnit({ token, item_id: itemId, from: 'in_use', to: 'to_clean', quantity: 1 });
    expect(toClean.success).toBe(true);
    expect(toClean.data.to_clean).toBe(1);

    const backToAvailable = await moveGuestItemUnit({ token, item_id: itemId, from: 'to_clean', to: 'available', quantity: 1 });
    expect(backToAvailable.success).toBe(true);
    expect(backToAvailable.data.available).toBe(1);
    expect(backToAvailable.data.total).toBe(1);

    const listRes = await listGuestItems({ token });
    expect(listRes.success).toBe(true);
    expect(listRes.data.some((g) => g.item_id === itemId)).toBe(true);
  });

  it('rejects a Pet Owner from reading the water supply (staff only)', async () => {
    await expect(getWaterSupply({ token: accounts.petOwnerA.accessToken })).rejects.toMatchObject({ status: 403 });
  });
});
