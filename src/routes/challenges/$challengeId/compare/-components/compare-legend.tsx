import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScorePill } from '@/components/ui/score-pill';
import { getInitials } from '@/lib/avatar';
import { verdictFor } from '@/lib/verdict';
import { cn } from '@/lib/utils';
import { VerdictPill } from './verdict-pill';
import type { CompareCandidate } from './types';

export function CompareLegend({
  candidates,
  visibleIds,
  overallWinnerId,
  onToggle,
  className,
}: {
  candidates: CompareCandidate[];
  visibleIds: Set<string>;
  overallWinnerId: string | null;
  onToggle: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 md:border-l md:border-border md:pl-6',
        className,
      )}
    >
      <div className="flex flex-col gap-0.5">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
          Candidates
        </h2>
        <span className="text-2xs text-fg-faint">Click a row to toggle</span>
      </div>

      <ul className="flex flex-col gap-2">
        {candidates.map((c) => {
          const visible = visibleIds.has(c.id);
          const isWinner = c.id === overallWinnerId;
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={visible}
                onClick={() => onToggle(c.id)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2.5 text-left shadow-card transition-[background-color,border-color,opacity] hover:bg-subtle-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  !visible && 'opacity-40 hover:opacity-70',
                  isWinner &&
                    'border-score-green-fg/40 bg-linear-to-r from-score-green-bg/40 to-transparent',
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-[3px] ring-1 ring-black/5"
                  style={{ background: c.color }}
                />
                <Avatar size="sm" aria-hidden="true">
                  {c.avatarUrl && (
                    <AvatarImage src={c.avatarUrl} alt={c.name} />
                  )}
                  <AvatarFallback
                    className="text-2xs font-semibold text-white"
                    style={{ background: c.color }}
                  >
                    {getInitials(c.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center gap-1.5 truncate text-sm font-semibold text-fg">
                    {c.name}
                    {isWinner && (
                      <span
                        title="Highest overall score"
                        className="rounded-pill bg-score-green-bg px-1.5 py-px text-2xs font-bold uppercase tracking-wide text-score-green-fg"
                      >
                        Top
                      </span>
                    )}
                  </span>
                  <VerdictPill verdict={verdictFor(c.score)} />
                </span>
                <ScorePill value={c.score} scale={100} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
