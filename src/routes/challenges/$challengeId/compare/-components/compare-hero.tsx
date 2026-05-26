import { useState } from 'react';
import { RadarChart } from './radar-chart';
import { CompareLegend } from './compare-legend';
import type { CompareCandidate } from './types';

export function CompareHero({
  candidates,
  overallWinnerId,
}: {
  candidates: CompareCandidate[];
  overallWinnerId: string | null;
}) {
  const [visibleIds, setVisibleIds] = useState<Set<string>>(
    () => new Set(candidates.map((c) => c.id)),
  );

  function toggle(id: string) {
    setVisibleIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="grid items-center gap-2 rounded-lg border border-border bg-card p-6 shadow-card md:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-h-[380px] items-center justify-center md:min-h-[480px]">
        <RadarChart candidates={candidates} visibleIds={visibleIds} />
      </div>
      <CompareLegend
        candidates={candidates}
        visibleIds={visibleIds}
        overallWinnerId={overallWinnerId}
        onToggle={toggle}
      />
    </div>
  );
}
