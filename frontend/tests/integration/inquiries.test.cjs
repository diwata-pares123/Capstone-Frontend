const {
  createInquiry,
  listInquiries,
  answerInquiry,
  markInquiriesNotified,
} = require('../../src/services/inquiryService.js');
const { loadSharedAccounts } = require('./helpers/testAccounts.cjs');

// Covers inquiryService.js, the real service wrapper FrontdeskInquiriesPage.jsx
// now calls instead of reading/writing the local-only inquiryStore.js.
// createInquiry has no token requirement, matching the local version's own
// behavior (callable by a guest) -- confirmed from source.
describe('inquiryService (real backend)', () => {
  let accounts;

  beforeAll(() => {
    accounts = loadSharedAccounts();
  });

  it('a guest (no token) can submit an inquiry, which a Business Owner can then see and answer', async () => {
    const hasBO = Boolean(process.env.BUSINESS_OWNER_TEST_EMAIL && process.env.BUSINESS_OWNER_TEST_PASSWORD);
    if (!hasBO) {
      console.warn('BUSINESS_OWNER_TEST_* not set -- skipping (cannot verify staff-side visibility without it).');
      return;
    }
    if (!accounts.businessOwner) throw new Error('BUSINESS_OWNER_TEST_* was set but login failed during global setup -- check the credentials.');

    const created = await createInquiry({ name: 'FE IT Guest', text: `FE integration test ${Date.now()}` });
    expect(created.success).toBe(true);
    const inquiryId = created.data.inquiry_id;

    const list = await listInquiries({ token: accounts.businessOwner.accessToken, status: 'unanswered' });
    expect(list.success).toBe(true);
    expect(list.data.some((i) => i.inquiry_id === inquiryId)).toBe(true);

    const answered = await answerInquiry({
      token: accounts.businessOwner.accessToken,
      inquiry_id: inquiryId,
      reply: 'Thanks for reaching out!',
    });
    expect(answered.success).toBe(true);
    expect(answered.data.status).toBe('answered');
  });

  it('any authenticated role can mark an inquiry as notified', async () => {
    const created = await createInquiry({ name: 'FE IT Guest', text: `FE integration test notified ${Date.now()}` });
    const res = await markInquiriesNotified({
      token: accounts.petOwnerA.accessToken,
      inquiry_ids: [created.data.inquiry_id],
    });
    expect(res.success).toBe(true);
  });

  it('rejects a Pet Owner from listing inquiries (staff only)', async () => {
    await expect(
      listInquiries({ token: accounts.petOwnerA.accessToken }),
    ).rejects.toMatchObject({ status: 403 });
  });
});
