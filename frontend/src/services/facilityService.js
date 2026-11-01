import { apiClient } from './apiClient';

/**
 * Facility service — care tasks (disinfection/sanitation/aircon schedule),
 * completions, and pet belongings recorded at check-in.
 */

export async function listCareTasks({ token }) {
  return apiClient('facility/care-tasks', {
    method: 'GET',
    token,
  });
}

export async function createCareTask({ token, ...body }) {
  return apiClient('facility/care-tasks', {
    method: 'POST',
    token,
    body,
  });
}

export async function updateCareTask({ token, task_id, ...body }) {
  return apiClient(`facility/care-tasks/${task_id}`, {
    method: 'PATCH',
    token,
    body,
  });
}

export async function deleteCareTask({ token, task_id }) {
  return apiClient(`facility/care-tasks/${task_id}`, {
    method: 'DELETE',
    token,
  });
}

export async function listCareCompletions({ token, from, to }) {
  return apiClient('facility/care-completions', {
    method: 'GET',
    token,
    query: { from, to },
  });
}

export async function setCareCompletion({ token, task_id, date, done }) {
  return apiClient('facility/care-completions', {
    method: 'POST',
    token,
    body: { task_id, date, done },
  });
}

// Per-booking routine step completions (keyed by a stable step_key, not
// array position -- see buildRoutine() in ScheduleView.jsx).
export async function listRoutineCompletions({ token, booking_ids }) {
  return apiClient('facility/routine-completions', {
    method: 'GET',
    token,
    query: { booking_ids: booking_ids.join(',') },
  });
}

export async function setRoutineCompletion({ token, booking_id, step_key, done }) {
  return apiClient('facility/routine-completions', {
    method: 'POST',
    token,
    body: { booking_id, step_key, done },
  });
}

export async function getBelongings({ token, booking_id }) {
  return apiClient(`facility/belongings/${booking_id}`, {
    method: 'GET',
    token,
  });
}

// Bulk variant -- one request for N bookings instead of N requests.
// Response is {success, data: {booking_id: {...record}}}, only bookings
// that actually have recorded belongings appear as keys.
export async function getBelongingsBulk({ token, booking_ids }) {
  return apiClient('facility/belongings', {
    method: 'GET',
    token,
    query: { booking_ids: booking_ids.join(',') },
  });
}

export async function saveBelongings({ token, booking_id, basket, items, note }) {
  return apiClient(`facility/belongings/${booking_id}`, {
    method: 'PUT',
    token,
    body: { basket, items, note },
  });
}
