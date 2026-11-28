import { apiClient } from './apiClient';

// GAP FIX: Generate Reports used to compute every number client-side from
// whatever bookings/inventory the FE already happened to have loaded --
// never verified against the database, and the real source of the slow
// "wrong page count, then re-loads with the real data" flash the owner
// reported elsewhere. This one call replaces all of that with a single
// real, server-aggregated summary. Manager/Business Owner only.
export async function getReportsSummary({ token, period }) {
  return apiClient('reports/summary', {
    method: 'GET',
    token,
    query: period ? { period } : undefined,
  });
}
