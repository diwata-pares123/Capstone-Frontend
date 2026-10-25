import { apiClient } from './apiClient';

// Manager-only to write (confirmed live: Business Owner gets a real 403 on
// create/update/delete); Manager + Business Owner can both read.
export async function listMarketingCalendar({ token }) {
  return apiClient('marketing/calendar', { method: 'GET', token });
}

export async function createMarketingEntry({ token, date, title, platform, type, status, notes }) {
  return apiClient('marketing/calendar', {
    method: 'POST',
    token,
    body: { date, title, platform, type, status, notes },
  });
}

export async function updateMarketingEntry({ token, entry_id, date, title, platform, type, status, notes }) {
  return apiClient(`marketing/calendar/${entry_id}`, {
    method: 'PATCH',
    token,
    body: { date, title, platform, type, status, notes },
  });
}

export async function deleteMarketingEntry({ token, entry_id }) {
  return apiClient(`marketing/calendar/${entry_id}`, { method: 'DELETE', token });
}
