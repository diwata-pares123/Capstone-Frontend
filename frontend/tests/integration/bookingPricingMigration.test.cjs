const { submitBooking } = require('../../src/services/bookingService.js');
const { registerPet } = require('../../src/services/qrTrackingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

const BASE = 'http://localhost:3000/api';

// booking.bookings has a real "unique_booking_slot" constraint (one booking
// per exact date+time+service_type, system-wide) -- offsetting each test's
// day range keeps this file's own bookings from colliding with each other
// or with other suites across repeated runs.
function uniqueSlot(dayOffset) {
  const daysOut = dayOffset + Math.floor(Math.random() * 300);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  return { date: date.toISOString().slice(0, 10), time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

describe('Booking pricing migration (server-side computation, "option 2 shipped")', () => {
  let accounts;
  let petId;
  let catalog;

  beforeAll(async () => {
    accounts = loadSharedAccounts();
    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Pricing Migration Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 3,
      weight: 10,
      sex: 'Female',
    });
    if (!petRes.success) throw new Error(`Could not register test pet: ${JSON.stringify(petRes)}`);
    petId = petRes.pet_id;

    catalog = await fetch(`${BASE}/booking/pricing-catalog`, {
      headers: { Authorization: `Bearer ${accounts.petOwnerA.accessToken}` },
    }).then((r) => r.json());
  });

  describe('grooming', () => {
    it('rejects a submission missing size/type_option with a real 400', async () => {
      // GAP FIX: apiClient throws on a non-2xx response (see apiClient.js)
      // rather than resolving with { success: false } -- catch and assert
      // on the real thrown status instead of a resolved value.
      const slot = uniqueSlot(2000);
      await expect(
        submitBooking({ token: accounts.petOwnerA.accessToken, pet_id: petId, service_type: 'grooming', booking_date: slot.date, time_slot: slot.time })
      ).rejects.toMatchObject({ status: 400 });
    });

    it('computes total_price server-side from size/type_option, ignoring a client-sent total_price', async () => {
      const slot = uniqueSlot(2100);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'grooming',
        booking_date: slot.date,
        time_slot: slot.time,
        size: 'Dog Medium (7.01kg - 12kg)',
        type_option: 'Full Grooming',
        total_price: 1,
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(700);
    });

    it('flags a selected add-on with no fixed price in unpriced_addons, and excludes it from total_price', async () => {
      const slot = uniqueSlot(2200);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'grooming',
        booking_date: slot.date,
        time_slot: slot.time,
        size: 'Dog Small (7kg & Below)',
        type_option: 'Bath & Blow-Dry / Full Shave Only',
        add_on_keys: ['nail_trim_file', 'detangle_extreme'],
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(330 + 100); // base (330) + nail_trim_file (100); detangle_extreme has no fixed price
      expect(res.unpriced_addons).toContain('detangle_extreme');
    });
  });

  describe('boarding', () => {
    it('rejects a submission missing size/type_option with a real 400', async () => {
      const slot = uniqueSlot(2300);
      await expect(
        submitBooking({ token: accounts.petOwnerA.accessToken, pet_id: petId, service_type: 'boarding', booking_date: slot.date, time_slot: slot.time })
      ).rejects.toMatchObject({ status: 400 });
    });

    it('computes a flat Weekday total from the catalog, no hourly_duration needed', async () => {
      const slot = uniqueSlot(2400);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'boarding',
        booking_date: slot.date,
        time_slot: slot.time,
        size: 'Dog Medium (7.01kg - 12kg)',
        type_option: 'Weekday',
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(880);
    });

    it('multiplies the Hourly rate by hourly_duration', async () => {
      const slot = uniqueSlot(2500);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'boarding',
        booking_date: slot.date,
        time_slot: slot.time,
        size: 'Dog Medium (7.01kg - 12kg)',
        type_option: 'Hourly',
        hourly_duration: 3,
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(130 * 3);
    });
  });

  describe('training', () => {
    it('resolves total_price from training_type alone, no size/type_option involved', async () => {
      const slot = uniqueSlot(2600);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'training',
        booking_date: slot.date,
        time_slot: slot.time,
        training_type: 'basic',
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(15500);
    });

    it('resolves the bundle training_type to its own discounted total, not basic + advanced added up', async () => {
      const slot = uniqueSlot(2700);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'training',
        booking_date: slot.date,
        time_slot: slot.time,
        training_type: 'bundle',
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(25000);
    });
  });

  describe('vet_consultations', () => {
    it('rejects a submission with no add_on_keys -- required for this service type', async () => {
      const slot = uniqueSlot(2800);
      await expect(
        submitBooking({ token: accounts.petOwnerA.accessToken, pet_id: petId, service_type: 'vet_consultations', booking_date: slot.date, time_slot: slot.time })
      ).rejects.toMatchObject({ status: 400 });
    });

    it('sums the selected services from add_on_keys', async () => {
      const slot = uniqueSlot(2900);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'vet_consultations',
        booking_date: slot.date,
        time_slot: slot.time,
        add_on_keys: ['general_consult', 'xray'],
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(500 + 800);
    });
  });

  describe('daycare', () => {
    it('defaults to the flat base price with no add_on_keys sent (optional for this service type)', async () => {
      const slot = uniqueSlot(3000);
      const res = await submitBooking({ token: accounts.petOwnerA.accessToken, pet_id: petId, service_type: 'daycare', booking_date: slot.date, time_slot: slot.time });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(600);
    });

    it('adds the selected add-ons on top of the base price', async () => {
      const slot = uniqueSlot(3100);
      const res = await submitBooking({
        token: accounts.petOwnerA.accessToken,
        pet_id: petId,
        service_type: 'daycare',
        booking_date: slot.date,
        time_slot: slot.time,
        add_on_keys: ['lunch_meal'],
      });
      expect(res.success).toBe(true);
      expect(res.total_price).toBe(600 + 150);
    });
  });

  // GET /booking/pricing-catalog is the same source the backend uses to
  // compute every total_price asserted above -- cross-checking it here
  // means a future catalog change shows up as a clear diff in this one
  // place, instead of silently drifting out of sync with the hardcoded
  // numbers above (or with ServiceBookingPage.jsx's own local pricing
  // config, which mirrors this same catalog for the live on-screen total).
  it('GET /booking/pricing-catalog matches every price this suite assumed', () => {
    expect(catalog.success).toBe(true);
    const d = catalog.data;
    expect(d.grooming.pricing_table['Dog Medium (7.01kg - 12kg)']['Full Grooming']).toBe(700);
    expect(d.grooming.pricing_table['Dog Small (7kg & Below)']['Bath & Blow-Dry / Full Shave Only']).toBe(330);
    expect(d.boarding.pricing_table['Dog Medium (7.01kg - 12kg)'].Weekday).toBe(880);
    expect(d.boarding.pricing_table['Dog Medium (7.01kg - 12kg)'].Hourly).toBe(130);
    expect(d.training.training_types.basic).toBe(15500);
    expect(d.training.training_types.bundle).toBe(25000);
    expect(d.daycare.base_price).toBe(600);
    expect(d.add_ons.nail_trim_file).toBe(100);
    expect(d.add_ons.detangle_extreme).toBeNull();
    expect(d.add_ons.general_consult).toBe(500);
    expect(d.add_ons.xray).toBe(800);
    expect(d.add_ons.lunch_meal).toBe(150);
  });
});
