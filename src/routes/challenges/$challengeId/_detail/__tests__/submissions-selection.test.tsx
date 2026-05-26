import { describe, it, expect, beforeEach } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderComponent } from '@/test/render';
import { SubmissionsList } from '../-components/submissions-list';
import { useSelectionStore } from '../-components/selection-store';
import type { SubmissionsSearch } from '../-components/submissions-search';

beforeEach(() => {
  useSelectionStore.setState({ challengeId: null, selected: new Map() });
});

function renderList(
  challengeId: string,
  search: Partial<SubmissionsSearch> = {},
) {
  return renderComponent(
    <SubmissionsList
      challengeId={challengeId}
      search={{
        limit: 10,
        offset: 0,
        sortBy: 'createdAt',
        sortOrder: 'desc',
        search: '',
        status: '',
        score: '',
        ...search,
      }}
    />,
  );
}

describe('SubmissionsList — candidate selection', () => {
  it('only lets completed submissions be selected', async () => {
    renderList('c1');
    await waitFor(() =>
      expect(screen.getByText('David Kim')).toBeInTheDocument(),
    );

    expect(
      screen.getByRole('checkbox', { name: /Select David Kim for comparison/ }),
    ).not.toHaveAttribute('aria-disabled', 'true');
    expect(
      screen.getByRole('checkbox', {
        name: /Select John Smith for comparison/,
      }),
    ).not.toHaveAttribute('aria-disabled', 'true');
    // Emily Chen is in progress — her checkbox is disabled.
    expect(
      screen.getByRole('checkbox', { name: /Emily Chen has no review/ }),
    ).toHaveAttribute('aria-disabled', 'true');
  });

  it('reveals the selection bar and only enables Compare with two selected', async () => {
    const user = userEvent.setup();
    renderList('c1');
    await waitFor(() =>
      expect(screen.getByText('David Kim')).toBeInTheDocument(),
    );

    expect(
      screen.queryByRole('region', { name: 'Comparison selection' }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('checkbox', { name: /Select David Kim for comparison/ }),
    );

    const bar = screen.getByRole('region', { name: 'Comparison selection' });
    expect(within(bar).getByText('selected')).toBeInTheDocument();
    expect(within(bar).getByRole('button', { name: /Compare/ })).toBeDisabled();

    await user.click(
      screen.getByRole('checkbox', {
        name: /Select John Smith for comparison/,
      }),
    );

    expect(
      within(bar).getByRole('button', { name: 'Compare 2 candidates' }),
    ).toBeEnabled();
  });

  it('select-all picks every completed row and Clear empties the selection', async () => {
    const user = userEvent.setup();
    renderList('c1');
    await waitFor(() =>
      expect(screen.getByText('David Kim')).toBeInTheDocument(),
    );

    await user.click(
      screen.getByRole('checkbox', { name: /Select all reviewed/ }),
    );

    const bar = screen.getByRole('region', { name: 'Comparison selection' });
    expect(
      within(bar).getByRole('button', { name: 'Compare 2 candidates' }),
    ).toBeEnabled();

    await user.click(within(bar).getByRole('button', { name: 'Clear' }));

    expect(
      screen.queryByRole('region', { name: 'Comparison selection' }),
    ).not.toBeInTheDocument();
  });
});
