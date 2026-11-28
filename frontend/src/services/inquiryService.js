import { apiClient } from './apiClient';

// GAP FIX: PawBot's "a staff member will assist you soon" escalation used
// to be 100% local (inquiryStore.js) -- invisible across devices/staff.
// create has no token requirement, matching the local version's own
// behavior (callable by a guest).
export async function createInquiry({ name, email, text }) {
  return apiClient('inquiries', {
    method: 'POST',
    body: { name, email, text },
  });
}

export async function listInquiries({ token, status }) {
  return apiClient('inquiries', {
    method: 'GET',
    token,
    query: status ? { status } : undefined,
  });
}

export async function answerInquiry({ token, inquiry_id, reply }) {
  return apiClient(`inquiries/${inquiry_id}/answer`, {
    method: 'PATCH',
    token,
    body: { reply },
  });
}

export async function markInquiriesNotified({ token, inquiry_ids }) {
  return apiClient('inquiries/notified', {
    method: 'PATCH',
    token,
    body: { inquiry_ids },
  });
}
