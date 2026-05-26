import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/icon';
import { RUBRIC_LABELS } from '@/lib/rubric';
import { cn } from '@/lib/utils';
import { RUBRIC_KEYS, type CompareCandidate } from './types';

export function RubricBars({
  candidates,
  winnerPerCriterion,
}: {
  candidates: CompareCandidate[];
  winnerPerCriterion: Record<string, string | null>;
}) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const multiple = candidates.length > 1;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
      {RUBRIC_KEYS.map((key, idx) => {
        const winnerId = winnerPerCriterion[key];
        return (
          <div
            key={key}
            className={cn(
              'flex flex-col gap-3 px-5 py-4.5',
              idx > 0 && 'border-t border-border-soft',
            )}
          >
            <h3 className="text-sm font-semibold text-fg">
              {RUBRIC_LABELS[key]}
            </h3>
            <div className="flex flex-col gap-2">
              {candidates.map((c) => {
                const value = c.scores[key];
                const isWinner = multiple && winnerId === c.id;
                return (
                  <div
                    key={c.id}
                    title={c.name}
                    className="grid grid-cols-[10px_minmax(0,1fr)_3rem_1.25rem] items-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-[3px] ring-1 ring-black/5"
                      style={{ background: c.color }}
                    />
                    <div className="h-2.5 overflow-hidden rounded-full bg-border-soft">
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
                        style={{
                          width: animate ? `${value}%` : '0%',
                          background: c.color,
                        }}
                      />
                    </div>
                    <span className="text-right text-sm font-semibold tabular-nums text-fg">
                      {value}
                      <span className="ml-px font-medium text-fg-faint">%</span>
                    </span>
                    <span className="flex size-5 items-center justify-center">
                      {isWinner && (
                        <span
                          title="Best in this criterion"
                          className="flex size-4 items-center justify-center rounded-full bg-score-green-bg text-score-green-fg"
                        >
                          <Icon name="check" className="size-2.5" />
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="flex flex-wrap gap-4 border-t border-border-soft bg-subtle-bg px-5 py-3.5">
        {candidates.map((c) => (
          <span key={c.id} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[3px] ring-1 ring-black/5"
              style={{ background: c.color }}
            />
            <span className="text-xs font-medium text-fg-muted">{c.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
