import { apiClient } from './apiClient';

/**
 * Dashboard service
 * Role: Business Owner (1)
 */

export async function getExecutiveStats({ token, month, year }) {
  return apiClient('dashboard/executive', {
    method: 'POST',
    token,
    body: { month, year },
  });
}
