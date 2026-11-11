import { apiClient } from './apiClient';
import { createLocalStore } from '../utils/localStore.js';

// With no token (staff demo sign-in) cash records are kept in localStorage,
// in the same shape the API returns, so the Cash Tally buttons still work.
const localCashTx = createLocalStore('pawsitive_local_cash_transactions', []);
const localTallies = createLocalStore('pawsitive_local_cash_tallies', []);

// Frontdesk-only to record/submit (confirmed live: a 403 for Manager/BO on
// both); Manager/BO-only to review (confirmed live: a 403 for Frontdesk,
// even on its own tally). expected_cash/variance are computed server-side,
// never trusted from the client.
export async function logCashTransaction({ token, date, type, reference, customer, amount }) {
  if (!token) {
    const tx = { transaction_id: `tx-${Date.now()}`, transaction_date: date, created_at: new Date().toISOString(), type, reference, customer, amount };
    localCashTx.update((all) => [...all, tx]);
    return { success: true, data: tx };
  }
  return apiClient('billing/cash-tally/transactions', {
    method: 'POST',
    token,
    body: { date, type, reference, customer, amount },
  });
}

// date is required server-side -- there is no range/bulk variant.
export async function listCashTransactions({ token, date }) {
  if (!token) return { success: true, data: localCashTx.get().filter((t) => t.transaction_date === date) };
  return apiClient('billing/cash-tally/transactions', { method: 'GET', token, query: { date } });
}

export async function submitCashTally({ token, date, opening_float, counted_cash, notes }) {
  if (!token) {
    // Expected cash = opening float + every cash payment recorded that day
    const takings = localCashTx.get().filter((t) => t.transaction_date === date).reduce((sum, t) => sum + Number(t.amount || 0), 0);
    const tally = { tally_id: `tally-${Date.now()}`, tally_date: date, opening_float, expected_cash: Number(opening_float || 0) + takings, counted_cash, counted_by: null, notes, reviewed: false, reviewed_by: null };
    localTallies.update((all) => [tally, ...all.filter((t) => t.tally_date !== date)]);
    return { success: true, data: tally };
  }
  return apiClient('billing/cash-tally/submit', {
    method: 'POST',
    token,
    body: { date, opening_float, counted_cash, notes },
  });
}

export async function reviewCashTally({ token, tally_id }) {
  if (!token) {
    localTallies.update((all) => all.map((t) => (t.tally_id === tally_id ? { ...t, reviewed: true } : t)));
    return { success: true };
  }
  return apiClient(`billing/cash-tally/${tally_id}/review`, { method: 'PATCH', token });
}

// Every tally ever submitted, newest first -- unscoped by date (no params).
export async function listCashTallies({ token }) {
  if (!token) return { success: true, data: localTallies.get() };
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
