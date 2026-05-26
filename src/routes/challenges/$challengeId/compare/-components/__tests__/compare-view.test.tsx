import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderComponent } from '@/test/render';
import { CompareView } from '../compare-view';
import type { CompareCandidate } from '../types';

const david: CompareCandidate = {
  id: 's-u3',
  name: 'David Kim',
  score: 92,
  color: '#2e90fa',
  summary: 'Exceptional code quality and architecture across the board.',
  scores: {
    codeQuality: 95,
    architecture: 93,
    testingAndCoverage: 90,
    readability: 91,
    problemSolving: 92,
  },
};

const john: CompareCandidate = {
  id: 's-u1',
  name: 'John Smith',
  score: 60,
  color: '#12b76a',
  summary: 'Solid fundamentals but thin testing and shaky error handling.',
  scores: {
    codeQuality: 50,
    architecture: 55,
    testingAndCoverage: 45,
    readability: 92,
    problemSolving: 40,
  },
};

function renderCompare(candidates: CompareCandidate[]) {
  return renderComponent(
    <CompareView
      challengeId="c1"
      challengeName="Senior Frontend Engineer"
      candidates={candidates}
    />,
  );
}

describe('CompareView', () => {
  it('renders the header and an accessible radar chart', async () => {
    renderCompare([david, john]);

    expect(
      await screen.findByRole('heading', { name: 'Comparing 2 candidates' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Radar chart comparing rubric scores/ }),
    ).toBeInTheDocument();
  });

  it('flags the top overall candidate and shows each verdict', async () => {
    renderCompare([john, david]); // pass out of order; the view re-ranks

    // David has the highest overall score, so only he gets the "Top" tag.
    expect(await screen.findByText('Top')).toBeInTheDocument();
    expect(screen.getAllByText('Strong hire').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Mixed').length).toBeGreaterThanOrEqual(1);
  });

  it('links each summary card to the full review', async () => {
    renderCompare([david, john]);

    const links = await screen.findAllByRole('link', {
      name: /Open full review/,
    });
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute(
      'href',
      '/challenges/c1/compare/submissions/s-u3',
    );
  });

  it('marks the winner of each rubric criterion in the default heatmap', async () => {
    renderCompare([david, john]);

    // One winner marker per criterion (5 rubric dimensions), N >= 2.
    expect(
      await screen.findAllByLabelText('Best in this criterion'),
    ).toHaveLength(5);
    // Each heatmap cell carries the full tooltip and a percentage score.
    expect(
      screen.getByTitle('David Kim · Code Quality: 95%'),
    ).toBeInTheDocument();
    expect(
      screen.getByTitle('John Smith · Readability: 92%'),
    ).toBeInTheDocument();
  });

  it('defaults to the heatmap and switches to the bars view', async () => {
    const user = userEvent.setup();
    renderCompare([david, john]);

    const heatmapTab = await screen.findByRole('button', { name: 'Heatmap' });
    const barsTab = screen.getByRole('button', { name: 'Bars' });
    expect(heatmapTab).toHaveAttribute('aria-pressed', 'true');
    expect(barsTab).toHaveAttribute('aria-pressed', 'false');

    // The heatmap has no per-criterion headings; the bars view does.
    expect(
      screen.queryByRole('heading', { name: 'Code Quality' }),
    ).not.toBeInTheDocument();

    await user.click(barsTab);
    expect(barsTab).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { name: 'Code Quality' }),
    ).toBeInTheDocument();
  });

  it('toggles a candidate on the radar from the legend', async () => {
    const user = userEvent.setup();
    renderCompare([david, john]);

    const legendRow = await screen.findByRole('button', { name: /David Kim/ });
    expect(legendRow).toHaveAttribute('aria-pressed', 'true');

    await user.click(legendRow);
    expect(legendRow).toHaveAttribute('aria-pressed', 'false');

    // With David hidden, the radar describes only John.
    expect(
      screen.getByRole('img', {
        name: 'Radar chart comparing rubric scores for John Smith.',
      }),
    ).toBeInTheDocument();
  });

  it('renders the summary through the clamped expandable text control', async () => {
    renderCompare([david, john]);

    // ExpandableText collapses the copy to a fixed line count until expanded.
    expect(await screen.findByText(david.summary)).toHaveClass('line-clamp-6');
  });

  it('maps every candidate name into the view', async () => {
    renderCompare([david, john]);

    expect(
      (await screen.findAllByText('David Kim')).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('John Smith').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/ranked strongest first/)).toBeInTheDocument();
  });
});
