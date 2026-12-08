// GAP FIX: Capstone-AI's `reply` text is genuine Markdown (bold, lists,
// GFM tables) -- confirmed live against the real deployed agent, e.g.
// "**pa-1**" used to render as literal asterisks since PawBotWidget.jsx
// dropped `msg.text` straight into JSX with no parser. ChatText (the one
// place that now runs it through react-markdown) is exported solely for
// this isolated render test -- everything else in the widget needs a live
// or mocked chat turn to reach.
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PawBotWidget, { ChatText } from './PawBotWidget';
import * as pawbotService from '../services/pawbotService.js';

jest.mock('../services/pawbotService.js');

describe('PawBotWidget ChatText', () => {
  it('renders **bold** markdown as a real <strong>, not literal asterisks', () => {
    render(<ChatText text="Your pet's ID is **pa-1**." />);
    const strong = screen.getByText('pa-1');
    expect(strong.tagName).toBe('STRONG');
    expect(screen.queryByText(/\*\*pa-1\*\*/)).not.toBeInTheDocument();
  });

  it('renders a GFM table as real table elements', () => {
    const table = [
      '| Size | Price |',
      '| --- | --- |',
      '| Small | ₱330 |',
    ].join('\n');
    render(<ChatText text={table} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Small')).toBeInTheDocument();
    expect(screen.getByText('₱330')).toBeInTheDocument();
  });

  it('renders a markdown list as real <li> items, not raw dashes', () => {
    render(<ChatText text={'- Bath & Blow-Dry\n- Full Grooming'} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByText(/^- Bath/)).not.toBeInTheDocument();
  });

  it('renders nothing for empty/undefined text instead of throwing', () => {
    const { container } = render(<ChatText text={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });

  // GAP FIX: a table's intrinsic content width (e.g. a full UUID forcing a
  // wide column) used to blow straight past the chat widget's own width
  // with no way to read the cut-off columns short of scrolling the whole
  // page. The table component override now wraps every table in its own
  // scroll container.
  it('wraps a GFM table in its own horizontal-scroll container', () => {
    const table = ['| Size | Price |', '| --- | --- |', '| Small | ₱330 |'].join('\n');
    render(<ChatText text={table} />);
    const wrapper = screen.getByRole('table').closest('.pawbot-table-scroll');
    expect(wrapper).not.toBeNull();
  });
});

// GAP FIX: pasting an image into the plain <textarea> was a silent no-op --
// browsers don't render clipboard image bytes as text, so Ctrl+V with an
// image on the clipboard did nothing visible. Found via real manual QA.
// Also covers the extraction_id fix: create_pet_from_extraction_tool's own
// docstring (Capstone-AI's graph.py) tells the model to pass extraction_id
// "if a prior tool result/message in this exact conversation genuinely
// already named one" -- confirmed the follow-up message actually names it
// now, instead of relying on the backend's "most recent upload" fallback.
describe('PawBotWidget pasted image', () => {
  const openWidget = () => {
    render(<PawBotWidget userName="Test User" userEmail="t@example.com" token="tok-123" role="user" onRequireAuth={() => {}} />);
    fireEvent.click(screen.getByLabelText('Ask our PawBot'));
  };

  const pasteFile = (file) => {
    const input = document.querySelector('.pawbot-input');
    const clipboardData = { items: [{ type: file.type, getAsFile: () => file }] };
    fireEvent.paste(input, { clipboardData });
  };

  beforeEach(() => {
    jest.clearAllMocks();
    pawbotService.streamChatMessage.mockResolvedValue({ status: 'complete', reply: 'Done!' });
  });

  it('routes a pasted image through the same upload path as the 📎 button', async () => {
    pawbotService.extractPetProfile.mockResolvedValue({ extraction_id: 'ext-abc-123', extracted: { name: 'Max' } });
    openWidget();

    const file = new File(['fake-bytes'], 'pet.png', { type: 'image/png' });
    pasteFile(file);

    await waitFor(() => expect(pawbotService.extractPetProfile).toHaveBeenCalledWith(
      expect.objectContaining({ token: 'tok-123', file })
    ));
    expect(await screen.findByText('📎 pet.png')).toBeInTheDocument();
  });

  it('names the real extraction_id in the follow-up message instead of the bare literal', async () => {
    pawbotService.extractPetProfile.mockResolvedValue({ extraction_id: 'ext-xyz-789', extracted: { name: 'Bella' } });
    openWidget();

    pasteFile(new File(['fake-bytes'], 'bella.jpg', { type: 'image/jpeg' }));

    await waitFor(() => expect(pawbotService.streamChatMessage).toHaveBeenCalled());
    const [callArgs] = pawbotService.streamChatMessage.mock.calls[0];
    expect(callArgs.message).toBe('create this pet from the extraction (extraction_id: ext-xyz-789)');
  });

  it('ignores a plain-text paste (no image on the clipboard)', async () => {
    openWidget();
    const input = document.querySelector('.pawbot-input');
    fireEvent.paste(input, { clipboardData: { items: [{ type: 'text/plain', getAsFile: () => null }] } });
    await new Promise((r) => setTimeout(r, 0));
    expect(pawbotService.extractPetProfile).not.toHaveBeenCalled();
  });
});
