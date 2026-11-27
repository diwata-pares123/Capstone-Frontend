// AI verification of attendant Live Update photos (D4 of the shared
// cross-repo plan) -- this is the one place Front Desk (role 2) and
// Business Owner (role 1) ever see an AI verdict (D5: roles 3/4/5 never
// do). Backend isn't deployed yet at the time this was written, so every
// network call is mocked against the documented contract; this must be
// re-verified against the real backend once it's live (same discipline as
// every other service-layer test in this repo).
import React from 'react';
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
import PhotoChecksPage from './PhotoChecksPage';
import { getPhotoCheckSettings, updatePhotoCheckSettings, getPhotoChecksQueue, reviewPhotoCheck } from '../services/photoChecksService';

jest.mock('../services/photoChecksService');

const QUEUE_ROW = {
  update_id: 'upd-1', booking_id: 'book-1', pet_name: 'Bella', title: 'Grooming — Before',
  status: 'flagged', confidence: 0.42, reason: 'Photo does not clearly show a pet.',
  review_outcome: null, created_at: '2026-11-20T10:00:00Z',
};

beforeEach(() => {
  jest.clearAllMocks();
  getPhotoCheckSettings.mockResolvedValue({ mode: 'shadow' });
  getPhotoChecksQueue.mockResolvedValue({ data: [QUEUE_ROW] });
  reviewPhotoCheck.mockResolvedValue({ success: true });
  updatePhotoCheckSettings.mockResolvedValue({ success: true });
});

describe('PhotoChecksPage', () => {
  it('renders a flagged row with its status chip, confidence and reason', async () => {
    render(<PhotoChecksPage token="t" canEditSettings={false} />);
    await waitFor(() => expect(screen.getByText('Bella')).toBeInTheDocument());
    // "Flagged" also appears in the stat card and the filter tab -- scope to
    // the row itself (found via its pet name) for the status chip specifically.
    const row = screen.getByText('Bella').closest('.photo-checks__row');
    expect(within(row).getByText('Flagged')).toBeInTheDocument();
    expect(within(row).getByText('Confidence: 42%')).toBeInTheDocument();
    expect(within(row).getByText('Photo does not clearly show a pet.')).toBeInTheDocument();
  });

  it('Front Desk (canEditSettings=false) sees the mode read-only, no toggle buttons', async () => {
    render(<PhotoChecksPage token="t" canEditSettings={false} />);
    await waitFor(() => expect(screen.getByText(/Mode: Shadow/)).toBeInTheDocument());
    expect(screen.queryByRole('button', { name: 'On' })).not.toBeInTheDocument();
  });

  it('Business Owner (canEditSettings=true) can change the mode, calling the real endpoint', async () => {
    render(<PhotoChecksPage token="t" canEditSettings />);
    const onButton = await screen.findByRole('button', { name: 'On' });
    fireEvent.click(onButton);
    await waitFor(() => expect(updatePhotoCheckSettings).toHaveBeenCalledWith({ token: 't', mode: 'on' }));
  });

  it('rolls back the mode optimistically if the update fails', async () => {
    updatePhotoCheckSettings.mockResolvedValueOnce({ success: false, message: 'Nope' });
    render(<PhotoChecksPage token="t" canEditSettings />);
    const onButton = await screen.findByRole('button', { name: 'On' });
    const shadowButton = screen.getByRole('button', { name: 'Shadow' });
    expect(shadowButton).toHaveClass('photo-checks__mode-btn--active');
    fireEvent.click(onButton);
    await waitFor(() => expect(screen.getByText('Nope')).toBeInTheDocument());
    // Rolled back to Shadow (the mocked current mode), not left on On.
    expect(shadowButton).toHaveClass('photo-checks__mode-btn--active');
    expect(onButton).not.toHaveClass('photo-checks__mode-btn--active');
  });

  it('filtering by status sends the right query param', async () => {
    render(<PhotoChecksPage token="t" canEditSettings={false} />);
    await waitFor(() => expect(getPhotoChecksQueue).toHaveBeenCalledWith(expect.objectContaining({ status: undefined })));
    fireEvent.click(screen.getByRole('button', { name: 'Passed' }));
    await waitFor(() => expect(getPhotoChecksQueue).toHaveBeenCalledWith(expect.objectContaining({ status: 'passed' })));
  });

  it('a review action calls the real endpoint with the right outcome, after confirming', async () => {
    render(<PhotoChecksPage token="t" canEditSettings={false} />);
    await waitFor(() => expect(screen.getByText('Bella')).toBeInTheDocument());
    // Opens the confirm modal; its own confirm button shares the same label.
    fireEvent.click(screen.getByRole('button', { name: 'False Alarm' }));
    const confirmButtons = await screen.findAllByRole('button', { name: 'False Alarm' });
    fireEvent.click(confirmButtons[confirmButtons.length - 1]);
    await waitFor(() => expect(reviewPhotoCheck).toHaveBeenCalledWith({ token: 't', update_id: 'upd-1', review_outcome: 'false_alarm' }));
  });

  it('rolls back a review optimistically if the save fails', async () => {
    reviewPhotoCheck.mockResolvedValueOnce({ success: false, message: 'Could not save' });
    render(<PhotoChecksPage token="t" canEditSettings={false} />);
    await waitFor(() => expect(screen.getByText('Bella')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'False Alarm' }));
    const confirmButtons = await screen.findAllByRole('button', { name: 'False Alarm' });
    fireEvent.click(confirmButtons[confirmButtons.length - 1]);
    await waitFor(() => expect(screen.getByText('Could not save')).toBeInTheDocument());
    expect(screen.queryByText(/Marked as/)).not.toBeInTheDocument();
  });
});
