const { getCatalog, registerProduct, restockItem, getLowStockAlerts, getDeductionReport } = require('../../src/services/inventoryService.js');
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

    const restockRes = await restockItem({ token, item_id: itemId, quantity_added: 3, confirm_password: writer.password });
    expect(restockRes.success).toBe(true);
  });
});
