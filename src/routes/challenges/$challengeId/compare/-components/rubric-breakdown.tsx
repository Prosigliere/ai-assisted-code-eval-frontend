import { useState } from 'react';
import { RubricBars } from './rubric-bars';
import { RubricHeatmap } from './rubric-heatmap';
import { RubricViewSwitcher } from './rubric-view-switcher';
import type { CompareCandidate, RubricView } from './types';

export function RubricBreakdown({
  candidates,
  winnerPerCriterion,
}: {
  candidates: CompareCandidate[];
  winnerPerCriterion: Record<string, string | null>;
}) {
  const [view, setView] = useState<RubricView>('heatmap');

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
          Rubric breakdown
        </h2>
        <RubricViewSwitcher value={view} onChange={setView} />
      </div>

      {view === 'heatmap' ? (
        <RubricHeatmap
          candidates={candidates}
          winnerPerCriterion={winnerPerCriterion}
        />
      ) : (
        <RubricBars
          candidates={candidates}
          winnerPerCriterion={winnerPerCriterion}
        />
      )}
    </section>
  );
}
