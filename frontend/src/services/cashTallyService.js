import { apiClient } from './apiClient';

// Front Desk-only to record/submit (confirmed live: a 403 for Manager/BO on
// both); Manager/BO-only to review (confirmed live: a 403 for Front Desk,
// even on its own tally). expected_cash/variance are computed server-side,
// never trusted from the client.
export async function logCashTransaction({ token, date, type, reference, customer, amount }) {
  return apiClient('billing/cash-tally/transactions', {
    method: 'POST',
    token,
    body: { date, type, reference, customer, amount },
  });
}

// date is required server-side -- there is no range/bulk variant.
export async function listCashTransactions({ token, date }) {
  return apiClient('billing/cash-tally/transactions', { method: 'GET', token, query: { date } });
}

export async function submitCashTally({ token, date, opening_float, counted_cash, notes }) {
  return apiClient('billing/cash-tally/submit', {
    method: 'POST',
    token,
    body: { date, opening_float, counted_cash, notes },
  });
}

export async function reviewCashTally({ token, tally_id }) {
  return apiClient(`billing/cash-tally/${tally_id}/review`, { method: 'PATCH', token });
}

// Every tally ever submitted, newest first -- unscoped by date (no params).
export async function listCashTallies({ token }) {
  return apiClient('billing/cash-tally/list', { method: 'GET', token });
}

export const toClientCashTransaction = (t) => ({
  id: t.transaction_id,
  date: t.transaction_date,
  time: new Date(t.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  type: t.type,
  reference: t.reference || '—',
  customer: t.customer || 'Walk-in',
  amount: t.amount,
});

export const toClientCashTally = (t) => ({
  id: t.tally_id,
  date: t.tally_date,
  openingFloat: t.opening_float,
  expectedCash: t.expected_cash,
  countedCash: t.counted_cash,
  countedBy: t.counted_by,
  notes: t.notes || '',
  reviewed: t.reviewed,
  reviewedBy: t.reviewed_by,
});
