const { registerPet, generateQrCode } = require('../../src/services/qrTrackingService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

describe('qrTrackingService (Phase 1 -- real backend)', () => {
  let accounts;
  let ownerAPetId;

  beforeAll(async () => {
    accounts = loadSharedAccounts();
    const res = await registerPet({
      token: accounts.petOwnerA.accessToken,
      name: 'FE Integration Test Pet',
      species: 'Dog',
      breed: 'Mixed',
      age: 2,
      weight: 8,
      sex: 'Male',
    });
    if (!res.success) throw new Error(`Could not register test pet: ${JSON.stringify(res)}`);
    ownerAPetId = res.pet_id;
  });

  it("lets a Pet Owner generate their own pet's real QR code", async () => {
    const res = await generateQrCode({ token: accounts.petOwnerA.accessToken, pet_id: ownerAPetId });
    expect(res.success).toBe(true);
    expect(res.pet.qr_code_url).toEqual(expect.any(String));
  });

  // GAP FIX (backend): this used to be a silent 403 the frontend's catch
  // block mistook for "QR generation is staff-only" and papered over with a
  // fake local placeholder. Now fixed and live-verified by the backend team
  // with a real cross-owner attempt -- encoding that exact attack scenario
  // here so a regression shows up as a failing test, not a support ticket.
  it("rejects a Pet Owner generating a QR for a different owner's pet with a clean 403, not a crash", async () => {
    await expect(
      generateQrCode({ token: accounts.petOwnerB.accessToken, pet_id: ownerAPetId })
    ).rejects.toMatchObject({ status: 403 });
  });
});
