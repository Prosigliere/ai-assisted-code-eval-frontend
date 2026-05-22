import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SubmissionsFilterBar } from '../-components/submissions-filter-bar';

function renderBar(
  overrides: Partial<Parameters<typeof SubmissionsFilterBar>[0]> = {},
) {
  const props = {
    search: '',
    score: '' as const,
    filtersActive: false,
    onSearchChange: vi.fn(),
    onScoreChange: vi.fn(),
    onClear: vi.fn(),
    ...overrides,
  };
  render(<SubmissionsFilterBar {...props} />);
  return props;
}

describe('SubmissionsFilterBar', () => {
  it('renders the score band chips with their ranges', () => {
    renderBar();

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Strong/ })).toHaveTextContent(
      '8.0+',
    );
    expect(screen.getByRole('button', { name: /Mid/ })).toHaveTextContent(
      '6.5–7.9',
    );
    expect(screen.getByRole('button', { name: /Weak/ })).toHaveTextContent(
      '< 6.5',
    );
    expect(
      screen.getByRole('button', { name: 'Unscored' }),
    ).toBeInTheDocument();
  });

  it('marks the active score band chip as pressed', () => {
    renderBar({ score: 'strong' });

    expect(screen.getByRole('button', { name: /Strong/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('calls onScoreChange when a band chip is clicked', async () => {
    const user = userEvent.setup();
    const { onScoreChange } = renderBar();

    await user.click(screen.getByRole('button', { name: /Strong/ }));

    expect(onScoreChange).toHaveBeenCalledWith('strong');
  });

  it('clears the score band when the All chip is clicked', async () => {
    const user = userEvent.setup();
    const { onScoreChange } = renderBar({ score: 'strong' });

    await user.click(screen.getByRole('button', { name: 'All' }));

    expect(onScoreChange).toHaveBeenCalledWith('');
  });

  it('debounces search input changes', async () => {
    const user = userEvent.setup();
    const { onSearchChange } = renderBar();

    await user.type(
      screen.getByRole('textbox', { name: /search submissions/i }),
      'jane',
    );

    await waitFor(() => {
      expect(onSearchChange).toHaveBeenCalledWith('jane');
    });
  });

  it('shows a clear button only when filters are active', async () => {
    const user = userEvent.setup();
    const { onClear } = renderBar({ filtersActive: true, score: 'strong' });

    const clearButton = screen.getByRole('button', { name: 'Clear filters' });
    await user.click(clearButton);

    expect(onClear).toHaveBeenCalled();
  });

  it('hides the clear button when no filters are active', () => {
    renderBar({ filtersActive: false });

    expect(
      screen.queryByRole('button', { name: 'Clear filters' }),
    ).not.toBeInTheDocument();
  });

  it('cancels a pending search debounce when filters are cleared', async () => {
    const user = userEvent.setup();
    // Committed search is empty (only a score filter is active), so the
    // typed-but-uncommitted draft must still be dropped on clear.
    const { onSearchChange, onClear } = renderBar({ filtersActive: true });

    await user.type(
      screen.getByRole('textbox', { name: /search submissions/i }),
      'jane',
    );
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));

    // Wait past the debounce window; the cancelled keystroke must not resurface.
    await new Promise((resolve) => setTimeout(resolve, 400));

    expect(onClear).toHaveBeenCalled();
    expect(onSearchChange).not.toHaveBeenCalledWith('jane');
  });
});
