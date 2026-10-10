const { addToCart, checkout } = require('../../src/services/shopService.js');
const { REAL_ITEM_ID_BY_LOCAL_ID } = require('../../src/data/shopData.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('shopService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // The Shop page itself (ShopPage.jsx) never calls the backend -- its
  // catalog display (photos, ratings, descriptions) is local/static. Real
  // wiring only happens at checkout: CheckoutPage.jsx translates each local
  // demo item through REAL_ITEM_ID_BY_LOCAL_ID (src/data/shopData.js) into
  // the real seeded backend UUID before calling addToCart/checkout. So the
  // test does exactly that -- no staff token needed at all, matching the
  // real app's actual flow (an earlier version of this test incorrectly
  // used a staff-only /inventory call to "discover" an item_id, which the
  // real app never does).
  it('lets a Pet Owner add a real catalog item to their cart and check out', async () => {
    const [localId, realItemId] = Object.entries(REAL_ITEM_ID_BY_LOCAL_ID)[0];
    expect(realItemId).toEqual(expect.any(String));

    const addRes = await addToCart({ token: accounts.petOwnerA.accessToken, item_id: realItemId, quantity: 1 });
    expect(addRes.success).toBe(true);

    const checkoutRes = await checkout({ token: accounts.petOwnerA.accessToken, delivery_method: 'pickup' });
    expect(checkoutRes.success).toBe(true);
  });
});
