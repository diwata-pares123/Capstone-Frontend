const {
  uploadPaymentProof,
  getMyPaymentProofs,
  getPaymentsQueue,
  listPayments,
  approvePaymentProof,
  rejectPaymentProof,
} = require('../../src/services/paymentsService.js');
const { registerPet } = require('../../src/services/qrTrackingService.js');
const { submitBooking } = require('../../src/services/bookingService.js');
const { addToCart, checkout, listShopProducts } = require('../../src/services/shopService.js');
const { getExecutiveStats } = require('../../src/services/dashboardService.js');
const { REAL_ITEM_ID_BY_LOCAL_ID } = require('../../src/data/shopData.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

// Manual proof-of-payment workflow (no payment gateway): a Pet Owner
// uploads a screenshot on a real order/booking, Front Desk/Manager/BO
// review and approve or reject it. Covers both reference types and the
// revenue-gating guard (only an APPROVED proof may ever affect revenue).
const TINY_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

// booking.bookings has a real "unique_booking_slot" constraint (one booking
// per exact date+time+service_type, system-wide) -- same randomization
// already used in booking.test.cjs, to avoid colliding with leftover data.
function uniqueBookingSlot() {
  const daysOut = 60 + Math.floor(Math.random() * 10000);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  return { date: date.toISOString().slice(0, 10), time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

// GAP FIX: a blind random pick among the 16 real items can still land on one
// that's genuinely depleted to 0 real stock from cumulative testing across
// sessions (confirmed live -- "Insufficient stock for Pawvide Rabbit Pet
// Food 500g"). Checking live stock_quantity first is the only fix that
// can't eventually recur the same way shop.test.cjs's old pure-random
// version did.
async function createRealOrder(token) {
  // page_size must cover the whole real catalog (1,700+ items and growing) --
  // a small page can miss these 16 specific items entirely depending on
  // where they land in the real, unsorted-for-this-purpose result set.
  const catalog = await listShopProducts({ page_size: 2000 });
  const realIds = new Set(Object.values(REAL_ITEM_ID_BY_LOCAL_ID));
  const candidates = (catalog.data || []).filter((i) => realIds.has(i.item_id) && i.stock_quantity > 0);
  if (candidates.length === 0) throw new Error('None of the real catalog items used by this suite currently have stock -- restock at least one before re-running.');
  const realItemId = candidates[Math.floor(Math.random() * candidates.length)].item_id;
  await addToCart({ token, item_id: realItemId, quantity: 1 });
  return checkout({ token, delivery_method: 'pickup' });
}

async function createRealBooking(token, petId) {
  const slot = uniqueBookingSlot();
  // GAP FIX: size/type_option are now required by the backend for a
  // grooming booking (400 without them); total_price is server-computed.
  return submitBooking({ token, pet_id: petId, service_type: 'grooming', booking_date: slot.date, time_slot: slot.time, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' });
}

describe('paymentsService (Phase 5 -- real backend, payment-proof workflow)', () => {
  let accounts;
  let petId;
  const hasFrontDesk = Boolean(process.env.FRONT_DESK_TEST_EMAIL && process.env.FRONT_DESK_TEST_PASSWORD);
  const hasManager = Boolean(process.env.MANAGER_TEST_EMAIL && process.env.MANAGER_TEST_PASSWORD);

  beforeAll(async () => {
    accounts = loadSharedAccounts();
    const petRes = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration Payments Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 3,
      weight: 10,
      sex: 'Female',
    });
    if (!petRes.success) throw new Error(`Could not register test pet: ${JSON.stringify(petRes)}`);
    petId = petRes.pet_id;
  });

  it('lets a Pet Owner upload a payment proof for a real order (amount resolved server-side, not sent)', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    expect(order.success).toBe(true);

    const proofRes = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken,
      reference_type: 'order',
      reference_id: order.order_id,
      reference_number: `TEST-ORDER-REF-${Date.now()}`,
      image_base64: TINY_PNG_BASE64,
      mime_type: 'image/png',
    });
    expect(proofRes.success).toBe(true);
    expect(proofRes.status).toBe('pending_review');
  });

  it('lets a Pet Owner upload a payment proof for a real booking, with a required amount', async () => {
    const booking = await createRealBooking(accounts.petOwnerA.accessToken, petId);
    expect(booking.success).toBe(true);

    const proofRes = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken,
      reference_type: 'booking',
      reference_id: booking.booking_id,
      amount: 500,
      reference_number: `TEST-BOOKING-REF-${Date.now()}`,
      image_base64: TINY_PNG_BASE64,
      mime_type: 'image/png',
    });
    expect(proofRes.success).toBe(true);
    expect(proofRes.status).toBe('pending_review');
  });

  // GAP FIX: this test's own premise ("no backend price list to fall back
  // on") predates this session's booking-pricing work -- the backend now
  // sets a fixed ₱100 amount_due_now reservation fee itself on every real
  // booking, and resolves a booking proof's omitted amount to that same
  // ₱100 server-side (confirmed live), the same way an order's proof
  // already resolves its amount server-side (test above). Updated to assert
  // the real, current contract instead of the one it replaced.
  it('a booking proof upload with no amount resolves to the real ₱100 reservation fee server-side', async () => {
    const booking = await createRealBooking(accounts.petOwnerA.accessToken, petId);
    const proofRes = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken,
      reference_type: 'booking',
      reference_id: booking.booking_id,
      reference_number: `TEST-NOAMOUNT-${Date.now()}`,
      image_base64: TINY_PNG_BASE64,
      mime_type: 'image/png',
    });
    expect(proofRes.success).toBe(true);
    expect(proofRes.amount).toBe(100);
  });

  it('rejects an upload with no reference_number', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    await expect(uploadPaymentProof({
      token: accounts.petOwnerA.accessToken,
      reference_type: 'order',
      reference_id: order.order_id,
      image_base64: TINY_PNG_BASE64,
      mime_type: 'image/png',
    })).rejects.toMatchObject({ status: 400 });
  });

  // GAP FIX regression test: a real zero-priced catalog item used to crash
  // this endpoint with an opaque 500 (amount > 0 DB constraint hit directly).
  // Now returns a clean 400 explaining there's nothing to pay. Skips itself
  // gracefully if no zero-priced item currently exists in the catalog.
  it('returns a clean 400, not a 500, when the order has no amount due (zero-priced item)', async () => {
    const catalog = await listShopProducts({ page_size: 50 });
    const zeroItem = (catalog.data || []).find((i) => i.stock_quantity > 0 && i.price === 0);
    if (!zeroItem) return;

    await addToCart({ token: accounts.petOwnerB.accessToken, item_id: zeroItem.item_id, quantity: 1 });
    const order = await checkout({ token: accounts.petOwnerB.accessToken, delivery_method: 'pickup' });
    await expect(uploadPaymentProof({
      token: accounts.petOwnerB.accessToken,
      reference_type: 'order',
      reference_id: order.order_id,
      reference_number: `TEST-ZEROPRICE-${Date.now()}`,
      image_base64: TINY_PNG_BASE64,
      mime_type: 'image/png',
    })).rejects.toMatchObject({ status: 400 });
  });

  it('re-uploading the same reference overwrites the previous proof and resets it to pending_review', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: 'FIRST-ATTEMPT-REF', image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const second = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: 'SECOND-ATTEMPT-REF', image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    expect(second.success).toBe(true);
    expect(second.status).toBe('pending_review');

    const mine = await getMyPaymentProofs({ token: accounts.petOwnerA.accessToken });
    const match = mine.data.find((p) => p.reference_type === 'order' && p.reference_id === order.order_id);
    expect(match.reference_number).toBe('SECOND-ATTEMPT-REF');
  });

  it("a Pet Owner's GET /payments/mine never includes another owner's proofs", async () => {
    const order = await createRealOrder(accounts.petOwnerB.accessToken);
    await uploadPaymentProof({
      token: accounts.petOwnerB.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `OWNER-B-ONLY-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const mineA = await getMyPaymentProofs({ token: accounts.petOwnerA.accessToken });
    expect(mineA.data.some((p) => p.reference_id === order.order_id)).toBe(false);
  });

  it('rejects a Pet Owner calling the Front Desk queue or the Manager/BO full history list', async () => {
    await expect(getPaymentsQueue({ token: accounts.petOwnerA.accessToken })).rejects.toMatchObject({ status: 403 });
    await expect(listPayments({ token: accounts.petOwnerA.accessToken })).rejects.toMatchObject({ status: 403 });
  });

  (hasFrontDesk ? it : it.skip)('lets Front Desk see a pending proof in the real review queue', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    const proof = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `QUEUE-VISIBILITY-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const queue = await getPaymentsQueue({ token: accounts.frontDesk.accessToken, page_size: 200 });
    expect(Array.isArray(queue.data)).toBe(true);
    expect(queue.data.some((p) => p.proof_id === proof.proof_id)).toBe(true);
  });

  // GAP FIX: this used to be Manager/BO-only (@Roles(1, 5)), but the
  // backend team deliberately widened GET /payments to @Roles(1, 2, 5)
  // earlier this session -- confirmed with the backend team directly --
  // specifically because Front Desk had no way to see proofs they'd
  // already reviewed (the /queue endpoint only ever shows pending_review).
  // Read-only: approve/reject are untouched, still @Roles(1, 2, 5) with the
  // same pre-existing 409 re-review guard, so this doesn't let Front Desk
  // un-approve or un-reject anything -- just see history they couldn't
  // before. This test's old 403 assertion predates that change.
  (hasFrontDesk ? it : it.skip)('lets Front Desk see the full payments history too, by design (read-only, not approve/reject)', async () => {
    const res = await listPayments({ token: accounts.frontDesk.accessToken });
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.pagination.total).toBeGreaterThan(0);
  });

  (hasFrontDesk ? it : it.skip)('lets Front Desk approve a proof, marking it approved', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    const proof = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `APPROVE-FLOW-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const approveRes = await approvePaymentProof({ token: accounts.frontDesk.accessToken, proof_id: proof.proof_id });
    expect(approveRes.success).toBe(true);
    expect(approveRes.status).toBe('approved');
  });

  (hasFrontDesk ? it : it.skip)('lets Front Desk reject a proof with a reason, visible back to the Pet Owner', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    const proof = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `REJECT-FLOW-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const rejectRes = await rejectPaymentProof({ token: accounts.frontDesk.accessToken, proof_id: proof.proof_id, reason: 'Amount mismatch' });
    expect(rejectRes.success).toBe(true);
    expect(rejectRes.status).toBe('rejected');

    const mine = await getMyPaymentProofs({ token: accounts.petOwnerA.accessToken });
    const match = mine.data.find((p) => p.proof_id === proof.proof_id);
    expect(match.reject_reason).toBe('Amount mismatch');
  });

  (hasFrontDesk ? it : it.skip)('returns 409 when re-reviewing an already-reviewed proof', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    const proof = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `DOUBLE-REVIEW-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    await approvePaymentProof({ token: accounts.frontDesk.accessToken, proof_id: proof.proof_id });
    await expect(approvePaymentProof({ token: accounts.frontDesk.accessToken, proof_id: proof.proof_id })).rejects.toMatchObject({ status: 409 });
  });

  (hasManager ? it : it.skip)('lets Manager see the full payments history, including ones Front Desk already reviewed', async () => {
    const order = await createRealOrder(accounts.petOwnerA.accessToken);
    const proof = await uploadPaymentProof({
      token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
      reference_number: `MGR-HISTORY-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
    });
    const full = await listPayments({ token: accounts.manager.accessToken, page_size: 200 });
    expect(full.data.some((p) => p.proof_id === proof.proof_id)).toBe(true);
  });

  // The guard the whole feature hinges on: revenue must only move on an
  // APPROVED proof. A rejected proof claiming an absurd amount must never
  // touch revenue at all, no matter what the Pet Owner claimed they paid.
  // Confirmed manually earlier this session (+20 exactly, ignoring a
  // rejected 999999 claim) -- this locks it in as a permanent regression test.
  (hasFrontDesk && hasManager ? it : it.skip)(
    'only counts an APPROVED proof toward revenue, never a rejected one regardless of claimed amount',
    async () => {
      const order = await createRealOrder(accounts.petOwnerA.accessToken);
      const booking = await createRealBooking(accounts.petOwnerA.accessToken, petId);
      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const year = String(now.getFullYear());

      const statsBefore = await getExecutiveStats({ token: accounts.manager.accessToken, month, year });

      const orderProof = await uploadPaymentProof({
        token: accounts.petOwnerA.accessToken, reference_type: 'order', reference_id: order.order_id,
        reference_number: `REVENUE-APPROVE-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
      });
      const bookingProof = await uploadPaymentProof({
        token: accounts.petOwnerA.accessToken, reference_type: 'booking', reference_id: booking.booking_id,
        amount: 999999, reference_number: `REVENUE-REJECT-${Date.now()}`, image_base64: TINY_PNG_BASE64, mime_type: 'image/png',
      });

      await approvePaymentProof({ token: accounts.frontDesk.accessToken, proof_id: orderProof.proof_id });
      await rejectPaymentProof({ token: accounts.frontDesk.accessToken, proof_id: bookingProof.proof_id, reason: 'Inflated claim' });

      const statsAfter = await getExecutiveStats({ token: accounts.manager.accessToken, month, year });
      expect(statsAfter.overview.total_revenue - statsBefore.overview.total_revenue).toBe(order.total);
    }
  );
});
