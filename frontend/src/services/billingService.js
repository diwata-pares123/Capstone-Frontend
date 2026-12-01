import { apiClient } from './apiClient';

// GAP FIX, 2026-12-01: compile_bill/pay_bill (billing-service) already
// correctly tally scanned extras (POS scan -> billing.billing_items) into a
// real total and close the ITIL service request on payment -- confirmed
// working end-to-end on the backend side, but had zero real Frontend
// caller anywhere. Wired into Front Desk's Check Out action (see
// FinalBillModal.jsx / FrontdeskView.jsx's handleCheckOut).

// Business Owner, Front Desk, or the Pet Owner viewing their own bill.
export async function compileBill({ token, service_request_id }) {
  return apiClient(`billing/${service_request_id}`, {
    method: 'GET',
    token,
  });
}

// Business Owner / Front Desk only. Closes the ITIL ticket on success --
// this is the final step of a service request's lifecycle.
export async function payBill({ token, service_request_id, payment_method, amount_tendered }) {
  return apiClient(`billing/pay/${service_request_id}`, {
    method: 'PATCH',
    token,
    body: { payment_method, amount_tendered, confirmed: true },
  });
}
