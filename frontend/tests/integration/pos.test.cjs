const { scanBarcode } = require('../../src/services/posService.js');
const { registerProduct } = require('../../src/services/inventoryService.js');
const { submitBooking, confirmBooking } = require('../../src/services/bookingService.js');
const { registerPet } = require('../../src/services/qrTrackingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

function uniqueBookingSlot() {
  const daysOut = 60 + Math.floor(Math.random() * 10000);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  return { date: date.toISOString().slice(0, 10), time };
}

describe('posService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // POST /pos/scan is @Roles(1, 2, 3) -- Business Owner, Front Desk,
  // Attendant/Groomer. Manager (5) is deliberately excluded -- confirmed
  // with the backend team: Manager's role is scoped to operational
  // oversight with no financial reports, and there's no Manager-facing POS
  // screen anywhere in the frontend. Not a gap -- expected behavior,
  // encoded below.
  const hasBO = Boolean(process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD);
  (hasBO ? it : it.skip)('scanning a real barcode against a real service request deducts stock and bills it', async () => {
    const bo = accounts.businessOwner;
    if (!bo) throw new Error('BUSINESS_OWNER_TEST_* was set but login failed during global setup -- check the credentials.');

    const barcode = `fe-it-pos-${Date.now()}`;
    const registerRes = await registerProduct({
      token: bo.accessToken,
      barcode,
      item_name: 'FE Integration POS Item',
      category: 'consumables',
      stock_quantity: 10,
      reorder_level: 1,
      unit_price: 25,
      confirm_password: bo.password,
    });
    expect(registerRes.success).toBe(true);

    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration POS Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 1,
      weight: 5,
      sex: 'Male',
    });
    const slot = uniqueBookingSlot();
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petRes.pet_id,
      service_type: 'grooming',
      booking_date: slot.date,
      time_slot: slot.time,
      // GAP FIX: total_price is now required by the backend (400 without it,
      // confirmed live) -- this test predates that contract change and never
      // got updated, so it started failing silently once the booking pricing
      // work shipped this session.
      total_price: 500,
    });
    expect(submitRes.success).toBe(true);

    const confirmRes = await confirmBooking({ token: bo.accessToken, booking_id: submitRes.booking_id });
    expect(confirmRes.success).toBe(true);
    const serviceRequestId = confirmRes.service_request_id;

    const scanRes = await scanBarcode({ token: bo.accessToken, barcode, service_request_id: serviceRequestId, quantity_used: 2 });
    expect(scanRes.success).toBe(true);
    expect(scanRes.remaining_stock).toBe(8);
    expect(scanRes.billing.amount_added).toBe(50);
  }, 30000);

  it('rejects a Pet Owner from using the POS (staff only)', async () => {
    await expect(
      scanBarcode({ token: accounts.petOwnerA.accessToken, barcode: 'irrelevant', service_request_id: 'irrelevant', quantity_used: 1 })
    ).rejects.toMatchObject({ status: 403 });
  });

  // Confirmed with the backend team (not a gap -- see comment above): by
  // design, Manager has no POS access at all.
  const hasManager = Boolean(process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD);
  (hasManager ? it : it.skip)('rejects a Manager from using the POS, by design', async () => {
    if (!accounts.manager) throw new Error('MANAGER_TEST_* was set but login failed during global setup -- check the credentials.');
    await expect(
      scanBarcode({ token: accounts.manager.accessToken, barcode: 'irrelevant', service_request_id: 'irrelevant', quantity_used: 1 })
    ).rejects.toMatchObject({ status: 403 });
  });
});
