// Phase 2 (Section 7 follow-up): trackingService.js -- the kennel
// scan/activity-log/checkout/list functions real staff pages already call
// (GrommerAttendantView.jsx's camera scanner, FrontdeskView.jsx's checkout),
// but which had no direct integration test of their own until now.
const { scanKennel, logActivity, checkOutKennel, getKennelList, getCustomerPetFeed } = require('../../src/services/trackingService.js');
const { registerPet, checkIn, generateQrCode } = require('../../src/services/qrTrackingService.js');
const { submitBooking, confirmBooking } = require('../../src/services/bookingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('trackingService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // scanKennel/logActivity/checkOutKennel/getKennelList are all
  // @Roles(1, 2, 3) -- Business Owner, Front Desk, Attendant/Groomer.
  const hasStaff = Boolean(
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.ATTENDANT_TEST_EMAIL && process.env.ATTENDANT_TEST_PASSWORD)
  );
  (hasStaff ? it : it.skip)('lets staff scan a kennel, log an activity, list kennels, and check out', async () => {
    const staff = accounts.frontDesk || accounts.businessOwner || accounts.attendant;
    if (!staff) throw new Error('A staff test credential was set but login failed during global setup -- check it.');
    const token = staff.accessToken;

    // Real check-in needed first (same chain as the Front Desk E2E flow)
    // so there's a genuinely occupied kennel + open service request to
    // scan/log against -- not fabricated IDs.
    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: `FE Integration Tracking Pet ${Date.now()}`,
      species: 'Dog',
      breed: 'Mixed',
      age: 2,
      weight: 10,
      sex: 'Male',
    });
    const qrRes = await generateQrCode({ token: accounts.petOwnerA.accessToken, pet_id: petRes.pet_id });
    const daysOut = 2 + Math.floor(Math.random() * 300);
    const date = new Date();
    date.setDate(date.getDate() + daysOut);
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petRes.pet_id,
      service_type: 'grooming',
      booking_date: date.toISOString().slice(0, 10),
      time_slot: '11:11',
      total_price: 500, // GAP FIX: now required by the backend (400 without it).
    });
    const confirmRes = await confirmBooking({ token, booking_id: submitRes.booking_id });
    const checkinRes = await checkIn({ token, qr_string: qrRes.qr_string, service_request_id: confirmRes.service_request_id });
    expect(checkinRes.success).toBe(true);
    const kennelId = checkinRes.data.assigned_kennel.kennel_id;

    const scanRes = await scanKennel({ token, kennel_id: kennelId });
    expect(scanRes.success).toBe(true);

    const activityRes = await logActivity({
      token,
      service_request_id: confirmRes.service_request_id,
      pet_id: petRes.pet_id,
      kennel_id: kennelId,
      activity_type: 'Fed',
      notes: 'FE integration test activity log.',
    });
    expect(activityRes.success).toBe(true);

    // Real finding: unlike every other list endpoint in this codebase,
    // GET /tracking/kennels does not wrap its response in {success, data}
    // -- confirmed live, the real shape is just {data: [...]}, no top-level
    // success field at all. Asserting on the real shape, not the assumed one.
    const kennelListRes = await getKennelList({ token, status: 'occupied' });
    expect(Array.isArray(kennelListRes.data)).toBe(true);
    expect(kennelListRes.data.some((k) => k.kennel_id === kennelId)).toBe(true);

    const checkoutRes = await checkOutKennel({ token, kennel_id: kennelId });
    expect(checkoutRes.success).toBe(true);
  }, 30000);

  // GET /tracking/feed/:pet_id includes role 4 (Pet Owner, their own pet).
  it("lets a Pet Owner read their own pet's real activity feed", async () => {
    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: `FE Integration Feed Pet ${Date.now()}`,
      species: 'Cat',
      breed: 'Mixed',
      age: 1,
      weight: 4,
      sex: 'Female',
    });
    const res = await getCustomerPetFeed({ token: accounts.petOwnerA.accessToken, pet_id: petRes.pet_id });
    expect(res.success).toBe(true);
  });
});
