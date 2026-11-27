// D5 of the shared cross-repo "AI photo check" plan: the ai_check verdict
// field (status/confidence/reason) is visible to Front Desk and Business
// Owner only -- the Attendant who actually sent the photo must NEVER see
// it, even if the backend response happens to carry it (today it only
// attaches ai_check for roles 1/2; this proves the attendant's own "sent"
// view is defensively safe regardless).
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LiveUpdatesView from './LiveUpdatesView';
import { listLiveUpdates, localLiveUpdatesStore } from '../services/trackingService';

jest.mock('../services/trackingService');

const APPT = { id: 'book-1', petId: 'pet-1', pet: 'Bella', customer: 'Irene Kim', status: 'Checked In', date: new Date().toISOString().slice(0, 10) };

const UPDATE_WITH_AI_CHECK = {
  update_id: 'upd-1',
  booking_id: 'book-1',
  title: 'Grooming — Before',
  caption: '',
  media_url: 'https://example.com/photo.jpg',
  created_at: new Date().toISOString(),
  sent_by: 'user-1',
  sent_by_name: 'Groomer Joy',
  ai_check: { status: 'flagged', confidence: 0.12, reason: 'Does not look like a pet.' },
};

beforeEach(() => {
  jest.clearAllMocks();
  listLiveUpdates.mockResolvedValue({ success: true, data: [UPDATE_WITH_AI_CHECK] });
  localLiveUpdatesStore.subscribe = jest.fn(() => () => {});
});

describe('LiveUpdatesView (Attendant/Groomer view)', () => {
  it('renders a sent update thumbnail and its preview without any trace of ai_check', async () => {
    render(<LiveUpdatesView appointments={[APPT]} isGroomer userName="Groomer Joy" currentUserId="user-1" role="grommer_attendant" token="t" />);

    const thumb = await waitFor(() => {
      const el = document.querySelector('.appt-thumb');
      expect(el).toBeTruthy();
      return el;
    });

    // Open the full preview overlay -- the richer of the two render sites.
    // Its title/caption/sender are concatenated into one text node, so this
    // matches by substring rather than an exact string.
    fireEvent.click(thumb);
    await waitFor(() => expect(document.querySelector('.appt-preview')).toBeTruthy());
    expect(document.querySelector('.appt-preview').textContent).toContain('Grooming — Before');

    expect(screen.queryByText(/flagged/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/does not look like a pet/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/confidence/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ai_check/i)).not.toBeInTheDocument();
  });
});
