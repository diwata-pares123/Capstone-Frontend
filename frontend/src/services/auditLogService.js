import { apiClient } from './apiClient';

// Real audit trail — GET /audit-log, Business Owner + Manager only.
export async function listAuditLog({ token, page, page_size }) {
  const query = {};
  if (page) query.page = page;
  if (page_size) query.page_size = page_size;
  return apiClient('audit-log', {
    method: 'GET',
    token,
    query: Object.keys(query).length ? query : undefined,
  });
}
