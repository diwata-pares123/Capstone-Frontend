// D5 of the shared cross-repo "AI photo check" plan: the ai_check verdict
// field (status/confidence/reason) is visible to Front Desk and Business
// Owner only -- Pet Owner must NEVER see it, even if the backend response
// happens to carry it (today it only attaches ai_check for roles 1/2, but
// this proves the owner's own page is also defensively safe if that ever
// changed or a stray field leaked through).
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import PetTrackingPage from './PetTrackingPage';
import { getCustomerPetFeed, listLiveUpdates, localLiveUpdatesStore } from '../services/trackingService';

jest.mock('../services/trackingService');

const PET = { id: 'pet-1', name: 'Bella', type: 'Dog', breed: 'Labrador', image: null };

const UPDATE_WITH_AI_CHECK = {
  update_id: 'upd-1',
  title: 'Grooming — Before',
  caption: 'All good',
  media_url: 'https://example.com/photo.jpg',
  created_at: '2026-11-20T10:00:00Z',
  // This field must never exist in the owner's own real response, but even
  // if it did (a backend bug, a shared type leaking an extra field), the
  // owner's page must not render any part of it.
  ai_check: { status: 'flagged', confidence: 0.12, reason: 'Does not look like a pet.' },
};

beforeEach(() => {
  jest.clearAllMocks();
  getCustomerPetFeed.mockResolvedValue({ success: true, data: [] });
  listLiveUpdates.mockResolvedValue({ success: true, data: [UPDATE_WITH_AI_CHECK] });
  localLiveUpdatesStore.subscribe = jest.fn(() => () => {});
});

describe('PetTrackingPage (Pet Owner view)', () => {
  it('renders a staff update but never any trace of its ai_check field', async () => {
    render(<PetTrackingPage token="t" pet={PET} liveStatus={null} bookingStatus={null} onBack={() => {}} />);

    // Ground truth: the real update itself did render (title text present).
    await waitFor(() => expect(screen.getByText('Grooming — Before')).toBeInTheDocument());

    // None of the AI verdict's own words appear anywhere in the page.
    expect(screen.queryByText(/flagged/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/does not look like a pet/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/confidence/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ai_check/i)).not.toBeInTheDocument();
  });
});
