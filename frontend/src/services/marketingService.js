import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';

// With no token (staff demo sign-in) entries are kept in localStorage, in the
// same shape the API returns, so Plan Content still saves.
const localEntries = createLocalStore('pawsitive_local_marketing_calendar', []);

// Manager-only to write (confirmed live: Business Owner gets a real 403 on
// create/update/delete); Manager + Business Owner can both read.
export async function listMarketingCalendar({ token }) {
  if (!token) return { success: true, data: localEntries.get() };
  return apiClient('marketing/calendar', { method: 'GET', token });
}

export async function createMarketingEntry({ token, date, title, platform, type, status, notes }) {
  if (!token) {
    const entry = { entry_id: `mk-${Date.now()}`, entry_date: date, title, platform, type, status, notes };
    localEntries.update((all) => [...all, entry]);
    return { success: true, data: entry };
  }
  return apiClient('marketing/calendar', {
    method: 'POST',
    token,
    body: { date, title, platform, type, status, notes },
  });
}

export async function updateMarketingEntry({ token, entry_id, date, title, platform, type, status, notes }) {
  if (!token) {
    localEntries.update((all) => all.map((x) => (x.entry_id === entry_id ? { ...x, entry_date: date, title, platform, type, status, notes } : x)));
    return { success: true };
  }
  return apiClient(`marketing/calendar/${entry_id}`, {
    method: 'PATCH',
    token,
    body: { date, title, platform, type, status, notes },
  });
}

export async function deleteMarketingEntry({ token, entry_id }) {
  if (!token) {
    localEntries.update((all) => all.filter((x) => x.entry_id !== entry_id));
    return { success: true };
  }
  return apiClient(`marketing/calendar/${entry_id}`, { method: 'DELETE', token });
}
