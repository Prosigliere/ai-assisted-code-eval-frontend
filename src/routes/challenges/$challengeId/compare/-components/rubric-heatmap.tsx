import { Fragment } from 'react';
import { RUBRIC_LABELS } from '@/lib/rubric';
import { HeatmapCell } from './heatmap-cell';
import { HeatmapScaleLegend } from './heatmap-scale-legend';
import { RUBRIC_KEYS, type CompareCandidate } from './types';

export function RubricHeatmap({
  candidates,
  winnerPerCriterion,
}: {
  candidates: CompareCandidate[];
  winnerPerCriterion: Record<string, string | null>;
}) {
  const multiple = candidates.length > 1;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5 shadow-card">
      <div
        style={{
          gridTemplateColumns: `var(--rb-left) repeat(${candidates.length}, minmax(0, 1fr))`,
        }}
        className="grid items-stretch gap-x-2.5 gap-y-2.5 [--rb-left:180px] max-md:[--rb-left:100px]"
      >
        <div aria-hidden="true" />
        {candidates.map((c) => (
          <div
            key={c.id}
            className="flex min-w-0 items-center gap-2 px-1 text-sm font-medium text-fg"
          >
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-[3px] ring-1 ring-black/5"
              style={{ background: c.color }}
            />
            <span className="truncate">{c.name.split(' ')[0]}</span>
          </div>
        ))}

        {RUBRIC_KEYS.map((key) => {
          const winnerId = winnerPerCriterion[key];
          return (
            <Fragment key={key}>
              <div className="flex items-center text-sm font-medium text-fg-muted max-md:text-xs">
                {RUBRIC_LABELS[key]}
              </div>
              {candidates.map((c) => (
                <HeatmapCell
                  key={c.id}
                  candidateName={c.name}
                  criterionLabel={RUBRIC_LABELS[key]}
                  score={c.scores[key]}
                  isWinner={multiple && winnerId === c.id}
                />
              ))}
            </Fragment>
          );
        })}
      </div>

      <HeatmapScaleLegend />
    </div>
  );
}
