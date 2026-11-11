import { apiClient } from './apiClient';
import { localCareTaskStore, localCareCompletionStore } from '../utils/facilityCareStore.js';

/**
 * Facility service — care tasks (disinfection/sanitation/aircon schedule),
 * completions, and pet belongings recorded at check-in. With no token
 * (offline/demo sign-in), care tasks and completions are kept in localStorage,
 * in the same shape the API returns.
 */

export async function listCareTasks({ token }) {
  if (!token) return { success: true, data: localCareTaskStore.get() };
  return apiClient('facility/care-tasks', {
    method: 'GET',
    token,
  });
}

export async function createCareTask({ token, ...body }) {
  if (!token) {
    const task = { task_id: `care-${Date.now()}`, ...body };
    localCareTaskStore.update((tasks) => [...tasks, task]);
    return { success: true, data: task };
  }
  return apiClient('facility/care-tasks', {
    method: 'POST',
    token,
    body,
  });
}

export async function updateCareTask({ token, task_id, ...body }) {
  if (!token) {
    const task = { task_id, ...body };
    localCareTaskStore.update((tasks) => tasks.map((t) => (t.task_id === task_id ? task : t)));
    return { success: true, data: task };
  }
  return apiClient(`facility/care-tasks/${task_id}`, {
    method: 'PATCH',
    token,
    body,
  });
}

export async function deleteCareTask({ token, task_id }) {
  if (!token) {
    localCareTaskStore.update((tasks) => tasks.filter((t) => t.task_id !== task_id));
    localCareCompletionStore.update((list) => list.filter((c) => c.task_id !== task_id));
    return { success: true };
  }
  return apiClient(`facility/care-tasks/${task_id}`, {
    method: 'DELETE',
    token,
  });
}

export async function listCareCompletions({ token, from, to }) {
  if (!token) {
    return { success: true, data: localCareCompletionStore.get().filter((c) => c.date >= from && c.date <= to) };
  }
  return apiClient('facility/care-completions', {
    method: 'GET',
    token,
    query: { from, to },
  });
}

// `by` only applies offline; the backend works it out from the signed-in user.
export async function setCareCompletion({ token, task_id, date, done, by }) {
  if (!token) {
    localCareCompletionStore.update((list) => {
      const others = list.filter((c) => !(c.task_id === task_id && c.date === date));
      return done ? [...others, { task_id, date, by, at: new Date().toISOString() }] : others;
    });
    return { success: true };
  }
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
