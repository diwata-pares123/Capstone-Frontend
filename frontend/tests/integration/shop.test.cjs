const { addToCart, checkout, listShopProducts } = require('../../src/services/shopService.js');
const { REAL_ITEM_ID_BY_LOCAL_ID } = require('../../src/data/shopData.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

// GAP FIX: randomizing among the 16 real items (see pickAvailableRealItemId
// below) spreads the load, but doesn't stop any single one of them from
// genuinely hitting 0 real stock over enough cumulative runs across enough
// sessions -- confirmed live, twice now, with two different items
// ("Pawvide Rabbit Pet Food 500g" both times coincidentally). Checking the
// real live stock_quantity before picking is the only fix that can't recur.
async function pickAvailableRealItemId() {
  // page_size must cover the whole real catalog (1,700+ items and growing) --
  // a small page can miss these 16 specific items entirely depending on
  // where they land in the real, unsorted-for-this-purpose result set.
  const catalog = await listShopProducts({ page_size: 2000 });
  const realIds = new Set(Object.values(REAL_ITEM_ID_BY_LOCAL_ID));
  const candidates = (catalog.data || []).filter((i) => realIds.has(i.item_id) && i.stock_quantity > 0);
  if (candidates.length === 0) throw new Error('None of the real catalog items used by this suite currently have stock -- restock at least one before re-running.');
  return candidates[Math.floor(Math.random() * candidates.length)].item_id;
}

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
    const realItemId = await pickAvailableRealItemId();
    expect(realItemId).toEqual(expect.any(String));

    const addRes = await addToCart({ token: accounts.petOwnerA.accessToken, item_id: realItemId, quantity: 1 });
    expect(addRes.success).toBe(true);

    const checkoutRes = await checkout({ token: accounts.petOwnerA.accessToken, delivery_method: 'pickup' });
    expect(checkoutRes.success).toBe(true);
  });
});
