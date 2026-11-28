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

// GAP FIX: checklist content (which tasks exist, their shift/text) used to
// be the hardcoded SOP_ITEMS constant -- these back the real Manager/BO
// add/edit/remove UI and the staff checklist's own task list.
export async function listSopItems({ token, role }) {
  return apiClient('sop/items', {
    method: 'GET',
    token,
    query: role ? { role } : undefined,
  });
}

export async function createSopItem({ token, role, shift, text }) {
  return apiClient('sop/items', {
    method: 'PATCH',
    token,
    body: { role, shift, text },
  });
}

export async function updateSopItem({ token, item_id, shift, text }) {
  return apiClient(`sop/items/${item_id}`, {
    method: 'PATCH',
    token,
    body: { shift, text },
  });
}

export async function deactivateSopItem({ token, item_id }) {
  return apiClient(`sop/items/${item_id}`, {
    method: 'DELETE',
    token,
  });
}
