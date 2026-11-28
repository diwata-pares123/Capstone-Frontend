// GAP FIX: a notification fires exactly when an order's stage changes --
// if a stage filter from an earlier visit was still selected, the
// just-updated order could now be in a different stage than the filter
// shows, hiding the very row the notification is about. This proves the
// filter resets to "All" when a notification's focusTarget arrives, and
// that the row carries the data-focus-id useFocusHighlight needs.
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import OrdersPage from './OrdersPage';
import { buildFocusTarget } from '../hooks/useFocusHighlight';

Element.prototype.scrollIntoView = jest.fn();

const ORDERS = [
  { id: 'order-paid', status: 'completed', created_at: '2026-11-01T00:00:00Z', items: [], total: 100 },
  { id: 'order-pending', status: 'pending', created_at: '2026-11-02T00:00:00Z', items: [], total: 200 },
];

describe('OrdersPage notification focus target', () => {
  it('renders each order card with its own data-focus-id', () => {
    render(<OrdersPage orders={ORDERS} token="t" paymentProofs={[]} onProofUploaded={() => {}} focusTarget={null} />);
    expect(document.querySelector('[data-focus-id="order-paid"]')).toBeTruthy();
    expect(document.querySelector('[data-focus-id="order-pending"]')).toBeTruthy();
  });

  it('resets an active stage filter back to All when a focusTarget arrives, so the target row is never hidden', () => {
    const { rerender } = render(<OrdersPage orders={ORDERS} token="t" paymentProofs={[]} onProofUploaded={() => {}} focusTarget={null} />);

    // Pick a filter that would hide "order-pending" (status pending -> To Pay stage, not Completed).
    fireEvent.click(screen.getByRole('button', { name: 'Completed' }));
    expect(document.querySelector('[data-focus-id="order-pending"]')).toBeFalsy();

    // A notification about that exact order arrives.
    rerender(<OrdersPage orders={ORDERS} token="t" paymentProofs={[]} onProofUploaded={() => {}} focusTarget={buildFocusTarget('order-pending')} />);

    expect(document.querySelector('[data-focus-id="order-pending"]')).toBeTruthy();
  });
});
