import { apiClient } from './apiClient';

// item_id is an opaque string to the backend -- this FE's own SOP_ITEMS ids
// (e.g. 'fd-1') work directly, confirmed live. date defaults to today
// server-side when omitted. Re-marking an already-completed item is a
// no-op server-side.
export async function markSopComplete({ token, item_id, date }) {
  return apiClient(`sop/${item_id}/complete`, {
    method: 'PATCH',
    token,
    query: date ? { date } : undefined,
  });
}

export async function unmarkSopComplete({ token, item_id, date }) {
  return apiClient(`sop/${item_id}/complete`, {
    method: 'DELETE',
    token,
    query: date ? { date } : undefined,
  });
}

// Returns every role's completions for the date (not scoped to the
// caller's own role) -- confirmed live, so this single call serves both
// a staff member's own checklist and Manager/BO's cross-role compliance view.
export async function listSopCompletions({ token, date }) {
  return apiClient('sop/completions', {
    method: 'GET',
    token,
    query: date ? { date } : undefined,
  });
}
