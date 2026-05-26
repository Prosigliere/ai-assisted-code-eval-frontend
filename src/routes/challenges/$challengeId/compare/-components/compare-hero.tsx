import { useState } from 'react';
import { RadarChart } from './radar-chart';
import { CompareLegend } from './compare-legend';
import { ChartLegendChips } from './chart-legend-chips';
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
    <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_320px] md:gap-6">
      <div className="flex items-center justify-center px-8 md:min-h-120 md:px-0">
        <RadarChart candidates={candidates} visibleIds={visibleIds} />
      </div>
      <ChartLegendChips
        candidates={candidates}
        visibleIds={visibleIds}
        onToggle={toggle}
        className="md:hidden"
      />
      <CompareLegend
        candidates={candidates}
        visibleIds={visibleIds}
        overallWinnerId={overallWinnerId}
        onToggle={toggle}
        className="hidden md:flex"
      />
    </div>
  );
}
