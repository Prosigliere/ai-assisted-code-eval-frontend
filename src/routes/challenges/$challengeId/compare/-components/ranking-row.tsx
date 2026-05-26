import { Link } from '@tanstack/react-router';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScorePill } from '@/components/ui/score-pill';
import { getInitials } from '@/lib/avatar';
import { verdictFor } from '@/lib/verdict';
import { cn } from '@/lib/utils';
import { VerdictPill } from './verdict-pill';
import type { CompareCandidate } from './types';

export function RankingRow({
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
    <Link
      to="/challenges/$challengeId/compare/submissions/$submissionId"
      params={{ challengeId, submissionId: candidate.id }}
      search={(prev) => prev}
      className={cn(
        'flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5 shadow-card transition-[background-color,border-color]',
        'hover:bg-subtle-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        isWinner &&
          'border-score-green-fg/40 bg-linear-to-r from-score-green-bg/40 to-transparent',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'w-5 shrink-0 text-center text-xl font-semibold tabular-nums',
          isWinner ? 'text-score-green-fg' : 'text-fg-faint',
        )}
      >
        {rank}
      </span>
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
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold text-fg">
            {candidate.name}
          </span>
          {isWinner && (
            <span
              title="Highest overall score"
              className="shrink-0 rounded-pill border border-score-green-fg/30 px-1.5 py-px text-2xs font-bold uppercase tracking-wide text-score-green-fg"
            >
              Top
            </span>
          )}
        </div>
        <VerdictPill verdict={verdict} />
      </div>
      <ScorePill value={candidate.score} scale={100} />
    </Link>
  );
}
