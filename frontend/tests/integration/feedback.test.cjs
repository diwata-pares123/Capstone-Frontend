const { submitReview, getFeedback } = require('../../src/services/feedbackService.js');
const { submitBooking, confirmBooking } = require('../../src/services/bookingService.js');
const { registerPet, generateQrCode, checkIn } = require('../../src/services/qrTrackingService.js');
const { checkOutKennel } = require('../../src/services/trackingService.js');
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

describe('feedbackService (Phase 2 -- real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  // No staff needed for this one -- a bogus service_request_id should
  // reject cleanly rather than crash, regardless of role.
  it('rejects submitting feedback for a non-existent service request cleanly, not a crash', async () => {
    await expect(
      submitReview({ token: accounts.petOwnerA.accessToken, service_request_id: '00000000-0000-0000-0000-000000000000', rating: 5, comments: 'test' })
    ).rejects.toMatchObject({ status: expect.any(Number) });
  });

  // POST /feedback is @Roles(1, 2, 4) -- needs a Business Owner or Front
  // Desk to confirm the booking first so a real service_request_id exists.
  const hasConfirmer = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD)
  );
  (hasConfirmer ? it : it.skip)('lets a Pet Owner submit real feedback for their own completed service request', async () => {
    const confirmer = accounts.businessOwner || accounts.frontDesk;
    if (!confirmer) throw new Error('BUSINESS_OWNER_TEST_*/FRONT_DESK_TEST_* were set but login failed during global setup -- check the credentials.');

    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration Feedback Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 1,
      weight: 6,
      sex: 'Female',
    });
    const qrRes = await generateQrCode({ token: accounts.petOwnerA.accessToken, pet_id: petRes.pet_id });
    const slot = uniqueBookingSlot();
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petRes.pet_id,
      service_type: 'grooming',
      booking_date: slot.date,
      time_slot: slot.time,
      // GAP FIX: total_price is server-computed now; size/type_option are
      // the real required fields for a grooming booking.
      size: 'Dog Medium (7.01kg - 12kg)',
      type_option: 'Full Grooming',
    });
    const confirmRes = await confirmBooking({ token: confirmer.accessToken, booking_id: submitRes.booking_id });
    const serviceRequestId = confirmRes.service_request_id;

    // GAP FIX: this test only confirmed the booking and stopped there, which
    // used to be enough to leave feedback -- the backend now independently
    // enforces that service_request_status is genuinely completed/closed
    // (a real guard added this session, closing a gap where a direct API
    // call could bypass the frontend's own "Leave Feedback" gate). A real
    // check-in/check-out is now required to reach that state.
    const checkInRes = await checkIn({ token: confirmer.accessToken, qr_string: qrRes.qr_string, service_request_id: serviceRequestId });
    const kennelId = checkInRes.data.assigned_kennel.kennel_id;
    await checkOutKennel({ token: confirmer.accessToken, kennel_id: kennelId });

    const reviewRes = await submitReview({
      token: accounts.petOwnerA.accessToken,
      service_request_id: serviceRequestId,
      rating: 5,
      comments: 'FE integration test feedback.',
    });
    expect(reviewRes.success).toBe(true);
  });

  const hasReader = Boolean(
    (process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD) ||
    (process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD) ||
    (process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD)
  );
  (hasReader ? it : it.skip)('lets Business Owner/Front Desk/Manager read aggregated feedback', async () => {
    const reader = accounts.businessOwner || accounts.frontDesk || accounts.manager;
    if (!reader) throw new Error('A reader test credential was set but login failed during global setup -- check it.');
    const res = await getFeedback({ token: reader.accessToken, limit: 20 });
    expect(res.success).toBe(true);
  });
});
