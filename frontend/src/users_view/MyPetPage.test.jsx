// GAP FIX: "New photo of <pet>" (sent to the owner when a live update
// lands) used to only ever switch to 'mypet' -- a no-op if already there.
// Proves the specific pet card now carries data-focus-id and highlights
// when a matching focusTarget arrives.
import React from 'react';
import { render } from '@testing-library/react';
import MyPetPage from './MyPetPage';
import { buildFocusTarget } from '../hooks/useFocusHighlight';

Element.prototype.scrollIntoView = jest.fn();
global.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const PETS = [
  { id: 'pet-1', name: 'Bella', type: 'Dog', breed: 'Labrador' },
  { id: 'pet-2', name: 'Milo', type: 'Cat', breed: 'Mixed' },
];

describe('MyPetPage notification focus target', () => {
  it('renders each pet card with its own data-focus-id', () => {
    render(<MyPetPage token="t" pets={PETS} onAddPet={() => {}} onViewPet={() => {}} onBack={() => {}} focusTarget={null} />);
    expect(document.querySelector('[data-focus-id="pet-1"]')).toBeTruthy();
    expect(document.querySelector('[data-focus-id="pet-2"]')).toBeTruthy();
  });

  it('highlights the exact pet card a "new photo" notification is about', () => {
    const { rerender } = render(<MyPetPage token="t" pets={PETS} onAddPet={() => {}} onViewPet={() => {}} onBack={() => {}} focusTarget={null} />);
    const card = document.querySelector('[data-focus-id="pet-2"]');
    expect(card.classList.contains('focus-highlight')).toBe(false);

    rerender(<MyPetPage token="t" pets={PETS} onAddPet={() => {}} onViewPet={() => {}} onBack={() => {}} focusTarget={buildFocusTarget('pet-2')} />);

    expect(card.classList.contains('focus-highlight')).toBe(true);
    expect(document.querySelector('[data-focus-id="pet-1"]').classList.contains('focus-highlight')).toBe(false);
  });
});
