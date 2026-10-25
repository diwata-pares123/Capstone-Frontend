import { apiClient } from './apiClient';

// Resolved server-side from the caller's own role/account -- never a
// client-sent audience. Newest first, max 50.
export async function listNotifications({ token, unread_only }) {
  return apiClient('notifications', {
    method: 'GET',
    token,
    query: unread_only ? { unread_only: 'true' } : undefined,
  });
}

// Omit notification_ids to mark every one of the caller's own notifications read.
export async function markRemoteNotificationsRead({ token, notification_ids }) {
  return apiClient('notifications/read', {
    method: 'PATCH',
    token,
    body: notification_ids ? { notification_ids } : {},
  });
}
