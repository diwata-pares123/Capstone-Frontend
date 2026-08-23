import { apiClient } from './apiClient';

/**
 * POS (Point of Sale) service
 * Role: Staff
 */

export async function scanBarcode({
  token,
  barcode,
  service_request_id,
  quantity_used,
}) {
  return apiClient('pos/scan', {
    method: 'POST',
    token,
    body: { barcode, service_request_id, quantity_used },
  });
}
