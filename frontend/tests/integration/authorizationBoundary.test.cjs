// Phase 2 / Testing Suite Gap #3: "can endpoints be reached by manipulating
// the URL/headers, bypassing what the UI shows/hides per role." The UI
// hiding a button means nothing on its own -- this checks the actual
// server-side enforcement a Pet Owner token would hit if it called these
// staff-only endpoints directly (e.g. via devtools, not through any FE
// button), for every major sensitive write/read endpoint that didn't
// already have an explicit rejection test anywhere else in this suite.
const { createAccount, listAccounts } = require('../../src/services/accountsService.js');
const { setSchedule, markAttendance } = require('../../src/services/staffService.js');
const { registerProduct, restockItem } = require('../../src/services/inventoryService.js');
const { createPromotion, updatePromotion, deletePromotion } = require('../../src/services/promotionsService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('Authorization boundary -- a Pet Owner token against staff-only endpoints', () => {
  let accounts;
  let token;

  beforeAll(() => {
    accounts = loadSharedAccounts();
    token = accounts.petOwnerA.accessToken;
  });

  it('rejects creating a staff account', async () => {
    await expect(createAccount({
      token, email: `should-never-exist-${Date.now()}@mailinator.com`, password: 'TestPass123!',
      name: 'Should Not Be Created', role_id: 2,
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects listing the staff/account roster', async () => {
    await expect(listAccounts({ token })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects setting a staff member\'s schedule', async () => {
    await expect(setSchedule({
      token, staff_id: accounts.petOwnerA.userId, day_of_week: 1, shift_start: '09:00', shift_end: '17:00', is_day_off: false,
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects marking a staff member\'s attendance', async () => {
    await expect(markAttendance({
      token, staff_id: accounts.petOwnerA.userId, date: '2026-12-31', status: 'on_leave',
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects registering a new inventory product', async () => {
    await expect(registerProduct({
      token, barcode: `BND-${Date.now()}`, item_name: 'Should Never Be Created',
      category: 'Pet Food', stock_quantity: 1, reorder_level: 1, unit_price: 1,
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects restocking an existing inventory item', async () => {
    await expect(restockItem({
      token, item_id: '00000000-0000-0000-0000-000000000000', quantity_added: 1, confirm_password: 'irrelevant',
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects creating a promotion', async () => {
    await expect(createPromotion({
      token, image: 'data:image/png;base64,iVBORw0KGgo=', alt: 'Should never exist',
      heading: 'Should Never Be Created', text: 'x', btnText: 'x', services: ['pawlor'], requiresAuth: false,
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects updating a promotion', async () => {
    await expect(updatePromotion({
      token, promotion_id: '00000000-0000-0000-0000-000000000000', heading: 'Should never apply',
    })).rejects.toMatchObject({ status: 403 });
  });

  it('rejects deleting a promotion', async () => {
    await expect(deletePromotion({
      token, promotion_id: '00000000-0000-0000-0000-000000000000',
    })).rejects.toMatchObject({ status: 403 });
  });
});
