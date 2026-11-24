// GAP FIX: Capstone-AI's `reply` text is genuine Markdown (bold, lists,
// GFM tables) -- confirmed live against the real deployed agent, e.g.
// "**pa-1**" used to render as literal asterisks since PawBotWidget.jsx
// dropped `msg.text` straight into JSX with no parser. ChatText (the one
// place that now runs it through react-markdown) is exported solely for
// this isolated render test -- everything else in the widget needs a live
// or mocked chat turn to reach.
import React from 'react';
import { render, screen } from '@testing-library/react';
import { ChatText } from './PawBotWidget';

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
});
