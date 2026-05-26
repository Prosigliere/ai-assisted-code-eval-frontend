import { cn } from '@/lib/utils';
import type { CompareCandidate } from './types';

export function ChartLegendChips({
  candidates,
  visibleIds,
  onToggle,
  className,
}: {
  candidates: CompareCandidate[];
  visibleIds: Set<string>;
  onToggle: (id: string) => void;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        'flex flex-wrap items-center justify-center gap-2',
        className,
      )}
    >
      {candidates.map((c) => {
        const visible = visibleIds.has(c.id);
        const firstName = c.name.split(' ')[0];
        return (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={visible}
              onClick={() => onToggle(c.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-pill border border-border bg-card px-2.5 py-1 text-xs font-medium text-fg shadow-card transition-[opacity,background-color]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                !visible && 'opacity-40',
              )}
            >
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full ring-1 ring-black/5"
                style={{ background: c.color }}
              />
              <span className="truncate">{firstName}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
