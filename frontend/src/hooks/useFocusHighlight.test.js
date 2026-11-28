// GAP FIX: a notification click used to only ever switch tabs -- a no-op
// when already on the matching tab, confusing since it still marked the
// notification read. Facebook-style fix: always scroll to and highlight
// the exact row a notification is about.
import React from 'react';
import { render } from '@testing-library/react';
import { useFocusHighlight, buildFocusTarget } from './useFocusHighlight';

jest.useFakeTimers();
// jsdom doesn't implement scrollIntoView at all (real reason, not a style
// choice) -- calling it unmocked throws "is not a function".
Element.prototype.scrollIntoView = jest.fn();

function TestHost({ focusTarget }) {
  useFocusHighlight(focusTarget);
  return (
    <div>
      <div data-focus-id="row-1">Row 1</div>
      <div data-focus-id="row-2">Row 2</div>
    </div>
  );
}

describe('useFocusHighlight', () => {
  it('scrolls to and highlights the matching row, then clears after a delay', () => {
    const { rerender } = render(<TestHost focusTarget={null} />);

    const target = buildFocusTarget('row-2');
    rerender(<TestHost focusTarget={target} />);

    const row2 = document.querySelector('[data-focus-id="row-2"]');
    expect(row2.classList.contains('focus-highlight')).toBe(true);
    const row1El = document.querySelector('[data-focus-id="row-1"]');
    expect(row1El.classList.contains('focus-highlight')).toBe(false);

    jest.advanceTimersByTime(2300);
    expect(row2.classList.contains('focus-highlight')).toBe(false);
  });

  it('retriggers on a second click on the SAME target (fresh nonce), not just on a changed id', () => {
    const { rerender } = render(<TestHost focusTarget={null} />);

    rerender(<TestHost focusTarget={buildFocusTarget('row-1')} />);
    const row1 = document.querySelector('[data-focus-id="row-1"]');
    expect(row1.classList.contains('focus-highlight')).toBe(true);
    jest.advanceTimersByTime(2300);
    expect(row1.classList.contains('focus-highlight')).toBe(false);

    // Same targetId, but a real second click -- buildFocusTarget gives it a
    // fresh nonce, so the effect must fire again even though targetId alone
    // didn't change.
    rerender(<TestHost focusTarget={buildFocusTarget('row-1')} />);
    expect(row1.classList.contains('focus-highlight')).toBe(true);
  });

  it('does nothing when no element matches the targetId (never throws)', () => {
    expect(() => {
      const { rerender } = render(<TestHost focusTarget={null} />);
      rerender(<TestHost focusTarget={buildFocusTarget('does-not-exist')} />);
    }).not.toThrow();
  });

  it('buildFocusTarget returns null for a missing targetId', () => {
    expect(buildFocusTarget(null)).toBeNull();
    expect(buildFocusTarget(undefined)).toBeNull();
    expect(buildFocusTarget('')).toBeNull();
  });
});
