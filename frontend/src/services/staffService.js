import { apiClient } from './apiClient';

export async function getSchedule({ token, staff_id }) {
  return apiClient(`staff/schedule/${staff_id}`, { method: 'GET', token });
}

export async function setSchedule({ token, staff_id, day_of_week, shift_start, shift_end, is_day_off }) {
  return apiClient(`staff/schedule/${staff_id}`, {
    method: 'POST',
    token,
    body: { day_of_week, shift_start, shift_end, is_day_off },
  });
}

export async function getAttendance({ token, staff_id }) {
  return apiClient(`staff/attendance/${staff_id}`, { method: 'GET', token });
}

export async function clockIn({ token }) {
  return apiClient('staff/attendance/clock-in', { method: 'POST', token });
}

export async function clockOut({ token }) {
  return apiClient('staff/attendance/clock-out', { method: 'PATCH', token });
}

export async function markAttendance({ token, staff_id, date, status, clock_in, clock_out }) {
  return apiClient(`staff/attendance/${staff_id}/mark`, {
    method: 'PATCH',
    token,
    body: { date, status, clock_in, clock_out },
  });
}

export async function getAssignments({ token, staff_id }) {
  return apiClient(`staff/assignments/${staff_id}`, { method: 'GET', token });
}
