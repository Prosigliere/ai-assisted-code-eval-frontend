import { Link } from '@tanstack/react-router';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExpandableText } from '@/components/ui/expandable-text';
import { Icon } from '@/components/ui/icon';
import { getInitials } from '@/lib/avatar';
import { verdictFor } from '@/lib/verdict';
import type { ScoreTone } from '@/lib/scoreTone';
import { cn } from '@/lib/utils';
import { VerdictPill } from './verdict-pill';
import type { CompareCandidate } from './types';

const RANK_SUFFIX = ['st', 'nd', 'rd'];
const rankSuffix = (rank: number) => RANK_SUFFIX[rank - 1] ?? 'th';

const STRIPE: Record<ScoreTone, string> = {
  green: 'bg-score-green-solid',
  amber: 'bg-score-amber-solid',
  red: 'bg-score-red-solid',
  gray: 'bg-fg-faint',
};

export function SummaryCard({
  candidate,
  rank,
  isWinner,
  challengeId,
}: {
  candidate: CompareCandidate;
  rank: number;
  isWinner: boolean;
  challengeId: string;
}) {
  const verdict = verdictFor(candidate.score);
  return (
    <div
      className={cn(
        'relative flex flex-col gap-2.5 overflow-hidden rounded-lg border border-border bg-card p-4.5 shadow-card',
        isWinner &&
          '-translate-y-0.5 border-score-green-fg/45 ring-2 ring-score-green-fg/10',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0 h-0.75', STRIPE[verdict.tone])}
      />

      <div
        className={cn(
          'absolute top-3.5 right-4 flex items-baseline tabular-nums',
          isWinner ? 'text-score-green-fg' : 'text-fg-faint',
        )}
      >
        <span className="text-3xl leading-none font-bold tracking-tight">
          {rank}
        </span>
        <span className="ml-px text-2xs font-semibold uppercase tracking-wide">
          {rankSuffix(rank)}
        </span>
      </div>

      <div className="flex items-center gap-2.5 pr-11">
        <Avatar
          aria-hidden="true"
          style={{ boxShadow: `0 0 0 2px ${candidate.color}` }}
        >
          {candidate.avatarUrl && (
            <AvatarImage src={candidate.avatarUrl} alt={candidate.name} />
          )}
          <AvatarFallback
            className="text-xs font-semibold text-white"
            style={{ background: candidate.color }}
          >
            {getInitials(candidate.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="truncate text-sm font-semibold text-fg">
            {candidate.name}
          </div>
          <VerdictPill verdict={verdict} />
        </div>
      </div>

      <ExpandableText
        text={candidate.summary}
        clampClassName="line-clamp-6"
        className="text-sm leading-[1.55] text-fg-muted"
      />

      <Link
        to="/challenges/$challengeId/compare/submissions/$submissionId"
        params={{ challengeId, submissionId: candidate.id }}
        search={(prev) => prev}
        className="mt-auto inline-flex items-center gap-1 self-start rounded text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Open full review
        <Icon name="chevron-right" className="size-3" />
      </Link>
    </div>
  );
}
