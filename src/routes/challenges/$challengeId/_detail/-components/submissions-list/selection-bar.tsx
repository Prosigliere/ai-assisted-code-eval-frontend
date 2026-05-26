import { useNavigate } from '@tanstack/react-router';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { getChartColor, getInitials } from '@/lib/avatar';
import { cn } from '@/lib/utils';
import { useSelected, useSelectionActions } from './selection-store';

const MAX_AVATARS = 4;

export function SelectionBar({ challengeId }: { challengeId: string }) {
  const navigate = useNavigate();
  const selectedMap = useSelected(challengeId);
  const { clear } = useSelectionActions();

  const selected = [...selectedMap.values()];
  const count = selected.length;
  if (count === 0) return null;

  const canCompare = count >= 2;
  const shown = selected.slice(0, MAX_AVATARS);
  const overflow = count - shown.length;
  const ring = 'ring-2 ring-inverse-surface';

  function onCompare() {
    void navigate({
      to: '/challenges/$challengeId/compare',
      params: { challengeId },
      search: { ids: [...selectedMap.keys()] },
    });
  }

  return (
    <div
      role="region"
      aria-label="Comparison selection"
      className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-pill bg-inverse-surface py-2.5 pr-2.5 pl-3.5 text-sm font-medium text-white shadow-modal animate-in fade-in slide-in-from-bottom-2 duration-200 sm:bottom-6 sm:gap-3.5 sm:pr-3 sm:pl-4.5 dark:border dark:border-border"
    >
      <span className="inline-flex items-baseline gap-1.5">
        <span className="text-base font-bold tabular-nums">{count}</span>
        <span className="text-white/65">selected</span>
      </span>

      <ul className="flex">
        {shown.map((c, i) => (
          <li key={c.id} className={i === 0 ? '' : '-ml-2'}>
            <Avatar aria-hidden="true" className={cn('size-6.5', ring)}>
              {c.candidateAvatarUrl && (
                <AvatarImage src={c.candidateAvatarUrl} alt="" />
              )}
              <AvatarFallback
                className="text-2xs font-semibold text-white"
                style={{ background: getChartColor(c.candidateName) }}
              >
                {getInitials(c.candidateName)}
              </AvatarFallback>
            </Avatar>
          </li>
        ))}
        {overflow > 0 && (
          <li className="-ml-2">
            <span
              aria-hidden="true"
              className={cn(
                'flex size-6.5 items-center justify-center rounded-full bg-white/20 text-2xs font-bold text-white',
                ring,
              )}
            >
              +{overflow}
            </span>
          </li>
        )}
      </ul>

      <button
        type="button"
        onClick={clear}
        className="h-8.5 rounded-md px-2.5 font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Clear
      </button>

      <button
        type="button"
        onClick={onCompare}
        disabled={!canCompare}
        title={
          canCompare ? undefined : 'Select at least 2 candidates to compare'
        }
        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary-strong px-3.5 font-semibold whitespace-nowrap text-white shadow-primary transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-white/50 disabled:shadow-none sm:px-4"
      >
        <Icon name="users" className="size-3.5" />
        Compare
        {count > 1 && (
          <span className="hidden sm:inline"> {count} candidates</span>
        )}
      </button>
    </div>
  );
}
