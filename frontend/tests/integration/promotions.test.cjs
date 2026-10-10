const { listPromotions, createPromotion, updatePromotion, deletePromotion } = require('../../src/services/promotionsService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('promotionsService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  it('lists promotions publicly, with no auth needed (used by the landing page)', async () => {
    const res = await listPromotions();
    expect(res.success).toBe(true);
    expect(Array.isArray(res.data)).toBe(true);
  });

  // Needs a Business Owner or Manager login -- can't be self-signed-up (see
  // global-setup.cjs). Set BUSINESS_OWNER_TEST_EMAIL/PASSWORD or
  // MANAGER_TEST_EMAIL/PASSWORD to run this. Checked against env directly
  // (not the shared-accounts file, which beforeAll hasn't loaded yet when
  // this describe body runs) -- same pattern as booking.test.cjs.
  const hasWriter = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasWriter ? it : it.skip)('lets Business Owner/Manager create, update, and delete a real promotion', async () => {
    const writer = accounts.businessOwner || accounts.manager;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const token = writer.accessToken;
    const createRes = await createPromotion({
      token,
      image: 'data:image/png;base64,iVBORw0KGgo=',
      alt: 'FE integration test promo',
      heading: 'Integration Test Promo',
      text: 'Created by the Phase 2 integration suite.',
      btnText: 'Learn more',
      services: ['pawlor'], // real enum: pawlor, pawtel, daycare, pawcademy, vet, shop -- 'grooming' isn't valid
      requiresAuth: false,
    });
    expect(createRes.success).toBe(true);
    const promotionId = createRes.data.promotion_id;

    const updateRes = await updatePromotion({ token, promotion_id: promotionId, heading: 'Updated Integration Test Promo' });
    expect(updateRes.success).toBe(true);
    expect(updateRes.data.heading).toBe('Updated Integration Test Promo');

    const deleteRes = await deletePromotion({ token, promotion_id: promotionId });
    expect(deleteRes.success).toBe(true);
  });
});
