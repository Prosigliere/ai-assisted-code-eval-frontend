import { cn } from '@/lib/utils';
import { SummaryCard } from './summary-card';
import type { CompareCandidate } from './types';

const GRID_COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
  5: 'sm:grid-cols-2 xl:grid-cols-5',
};

export function CompareSummaries({
  candidates,
  challengeId,
}: {
  candidates: CompareCandidate[];
  challengeId: string;
}) {
  const showWinner = candidates.length > 1 && candidates[0].score != null;
  return (
    <section className="hidden flex-col gap-3 md:flex">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
        AI verdict &amp; summary
        <span className="ml-1.5 font-medium normal-case tracking-normal text-fg-faint">
          — ranked strongest first
        </span>
      </h2>
      <div
        className={cn(
          'grid grid-cols-1 gap-3.5',
          GRID_COLS[candidates.length] ?? 'sm:grid-cols-2',
        )}
      >
        {candidates.map((c, idx) => (
          <SummaryCard
            key={c.id}
            candidate={c}
            rank={idx + 1}
            isWinner={idx === 0 && showWinner}
            challengeId={challengeId}
          />
        ))}
      </div>
    </section>
  );
}
