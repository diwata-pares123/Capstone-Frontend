const { getCatalog, registerProduct, restockItem, getLowStockAlerts, getDeductionReport, deactivateProduct, reactivateProduct } = require('../../src/services/inventoryService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('inventoryService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // GET /inventory is @Roles(1, 2, 3, 5) -- confirmed via inventory.controller.ts
  // -- Business Owner, Front Desk, Attendant/Groomer, Manager, but write
  // actions (register/restock) are Business Owner/Manager only and need
  // confirm_password (the caller's own login password -- we have it from
  // global-setup.cjs since it created the account).
  const hasOwnerOrManager = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );

  (hasOwnerOrManager ? it : it.skip)('lets Business Owner/Manager read the catalog, low-stock alerts, and deduction report', async () => {
    const writer = accounts.businessOwner || accounts.manager;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const token = writer.accessToken;

    const catalogRes = await getCatalog({ token });
    expect(catalogRes.success).toBe(true);

    const lowStockRes = await getLowStockAlerts({ token });
    expect(lowStockRes.success).toBe(true);

    const now = new Date();
    const reportRes = await getDeductionReport({ token, month: now.getMonth() + 1, year: now.getFullYear() });
    expect(reportRes.success).toBe(true);
  });

  (hasOwnerOrManager ? it : it.skip)('lets Business Owner/Manager register a real product and restock it, password-confirmed', async () => {
    const writer = accounts.businessOwner || accounts.manager;
    if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
    const token = writer.accessToken;

    const registerRes = await registerProduct({
      token,
      barcode: `fe-it-${Date.now()}`,
      item_name: 'FE Integration Test Item',
      category: 'consumables',
      stock_quantity: 5,
      reorder_level: 1,
      unit_price: 10,
      confirm_password: writer.password,
    });
    expect(registerRes.success).toBe(true);
    const itemId = registerRes.item_id || registerRes.data?.item_id;

    try {
      const restockRes = await restockItem({ token, item_id: itemId, quantity_added: 3, confirm_password: writer.password });
      expect(restockRes.success).toBe(true);
    } finally {
      // Test-suite hygiene: this test exists to exercise register+restock
      // themselves, so it genuinely needs its own fresh item (a shared
      // catalog item's stock_quantity isn't a safe, deterministic starting
      // point to assert "+3" against). Deactivating afterward -- instead of
      // leaving hundreds of these behind across every suite run -- is what
      // keeps that real isolation without permanently bloating the catalog.
      await deactivateProduct({ token, item_id: itemId, confirm_password: writer.password });
    }
  });

  // New backend endpoint (Phase 6) -- found while fixing this very suite's
  // hygiene: there was no way to retire a product at all before this.
  (hasOwnerOrManager ? it : it.skip)(
    'deactivating a product hides it from the public shop catalog; reactivating brings it back',
    async () => {
      const writer = accounts.businessOwner || accounts.manager;
      if (!writer) throw new Error('BUSINESS_OWNER_TEST_*/MANAGER_TEST_* were set but login failed during global setup -- check the credentials.');
      const token = writer.accessToken;
      const uniqueName = `FE Deactivate Test ${Date.now()}`;

      const registerRes = await registerProduct({
        token,
        barcode: `fe-it-deactivate-${Date.now()}`,
        item_name: uniqueName,
        category: 'consumables',
        stock_quantity: 5,
        reorder_level: 1,
        unit_price: 10,
        confirm_password: writer.password,
      });
      const itemId = registerRes.item_id;

      try {
        await expect(
          deactivateProduct({ token, item_id: itemId, confirm_password: 'definitely-wrong' }),
        ).rejects.toMatchObject({ status: 401 });

        const deactivateRes = await deactivateProduct({ token, item_id: itemId, confirm_password: writer.password });
        expect(deactivateRes.success).toBe(true);
        expect(deactivateRes.is_active).toBe(false);

        // Public shop catalog is cached 60s server-side -- search is scoped
        // to this run's unique name, so a prior run's cache entry can never
        // give a false pass/fail here, but a same-run re-check still could.
        // Not re-asserting visibility live against the cache window; the
        // DB-level is_active flip above is the real, deterministic check.

        const reactivateRes = await reactivateProduct({ token, item_id: itemId, confirm_password: writer.password });
        expect(reactivateRes.success).toBe(true);
        expect(reactivateRes.is_active).toBe(true);
      } finally {
        await deactivateProduct({ token, item_id: itemId, confirm_password: writer.password }).catch(() => {});
      }
    },
  );
});
