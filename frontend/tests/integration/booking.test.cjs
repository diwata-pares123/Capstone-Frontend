const { submitBooking, getMyBookings, listBookings, submitWaiver, cancelBooking } = require('../../src/services/bookingService.js');
const { registerPet } = require('../../src/services/qrTrackingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

// booking.bookings has a real "unique_booking_slot" constraint (one booking
// per exact date+time+service_type, system-wide). Randomizing across a wide
// range keeps repeated suite runs from colliding with earlier leftover data
// -- same fix Capstone-Backend's own integration suite already applies.
function uniqueBookingSlot() {
  const daysOut = 60 + Math.floor(Math.random() * 10000);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  return { date: date.toISOString().slice(0, 10), time };
}

describe('bookingService (Phase 1 -- real backend)', () => {
  let accounts;
  let petId;

  beforeAll(async () => {
    accounts = loadSharedAccounts();
    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration Booking Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 3,
      weight: 10,
      sex: 'Female',
    });
    if (!petRes.success) throw new Error(`Could not register test pet: ${JSON.stringify(petRes)}`);
    petId = petRes.pet_id;
  });

  it('lets a Pet Owner submit a real booking and see it in their own list', async () => {
    const slot = uniqueBookingSlot();
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petId,
      service_type: 'grooming',
      booking_date: slot.date,
      time_slot: slot.time,
      size: 'Dog Medium (7.01kg - 12kg)',
      type_option: 'Full Grooming',
    });
    expect(submitRes.success).toBe(true);

    const myBookings = await getMyBookings({ token: accounts.petOwnerA.accessToken, page_size: 200 });
    expect(myBookings.success).toBe(true);
    expect(myBookings.data.some((b) => b.pet_id === petId)).toBe(true);
  });

  it('lets a Pet Owner file a real digital waiver for their own booking', async () => {
    const slot = uniqueBookingSlot();
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petId,
      service_type: 'grooming',
      booking_date: slot.date,
      time_slot: slot.time,
      size: 'Dog Medium (7.01kg - 12kg)',
      type_option: 'Full Grooming',
    });
    expect(submitRes.success).toBe(true);

    const waiverRes = await submitWaiver({
      token: accounts.petOwnerA.accessToken,
      booking_id: submitRes.booking_id,
      pet_id: petId,
      waiver_content: 'I agree to the terms and conditions of the pet care facility safety policies.',
      // GAP FIX (stale, pre-dates the pricing migration): waiver signing is
      // a real scanned/photographed document now (scan_base64 + mime_type),
      // not a text signature_data blob -- see bookingService.js.
      scan_base64: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      mime_type: 'image/png',
    });
    expect(waiverRes.success).toBe(true);
  });

  it('lets a Pet Owner cancel their own real booking', async () => {
    const slot = uniqueBookingSlot();
    const submitRes = await submitBooking({
      token: accounts.petOwnerA.accessToken,
      pet_id: petId,
      service_type: 'grooming',
      booking_date: slot.date,
      time_slot: slot.time,
      size: 'Dog Medium (7.01kg - 12kg)',
      type_option: 'Full Grooming',
    });
    expect(submitRes.success).toBe(true);

    const cancelRes = await cancelBooking({ token: accounts.petOwnerA.accessToken, booking_id: submitRes.booking_id });
    expect(cancelRes.success).toBe(true);

    const myBookings = await getMyBookings({ token: accounts.petOwnerA.accessToken, page_size: 200 });
    const cancelled = myBookings.data.find((b) => b.booking_id === submitRes.booking_id);
    expect(cancelled.status).toBe('cancelled');
  });

  // Needs a real Attendant/Groomer login -- can't be self-signed-up (see
  // global-setup.cjs). Set ATTENDANT_TEST_EMAIL/ATTENDANT_TEST_PASSWORD in
  // the environment to run this one; otherwise it skips with the reason
  // visible in the test output instead of failing or being silently absent.
  const hasAttendant = Boolean(process.env.ATTENDANT_TEST_EMAIL && process.env.ATTENDANT_TEST_PASSWORD);
  (hasAttendant ? it : it.skip)(
    'scopes booking/manage/list to the logged-in staff member for role 3 (Attendant/Groomer)',
    async () => {
      if (!accounts.attendant) {
        throw new Error('ATTENDANT_TEST_EMAIL/PASSWORD were set but login failed during global setup -- check the credentials.');
      }
      // NOTE: this endpoint's array is under `bookings`, not `data` --
      // unlike every other list endpoint in this codebase. Confirmed by
      // reading GrommerAttendantView.jsx (lines ~517, ~1078), which already
      // correctly reads `res.bookings` -- an earlier version of this test
      // wrongly assumed `res.data` and failed on that mismatch, not a real
      // app bug.
      const res = await listBookings({ token: accounts.attendant.accessToken, page_size: 200 });
      expect(res.success).toBe(true);
      expect(Array.isArray(res.bookings)).toBe(true);
      if (res.bookings.length > 0) {
        expect(res.bookings.every((b) => b.assigned_staff_id === accounts.attendant.userId)).toBe(true);
      }
    }
  );
});
