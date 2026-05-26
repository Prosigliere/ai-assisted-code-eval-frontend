import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import type { SubmissionDto } from '@/api/generated';
import { toPillStatus } from '@/lib/submission-status';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { stripProtocol } from '@/lib/repo';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/ui/link-button';
import { ScorePill } from '@/components/ui/score-pill';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Icon } from '@/components/ui/icon';
import { StatusPill } from '@/components/ui/status-pill';
import { SubmissionRowMenu } from './submission-row-menu';
import { useIsSelected, useSelectionActions } from './selection-store';

export function SubmissionItem({
  submission,
  challengeId,
}: {
  submission: SubmissionDto;
  challengeId: string;
}) {
  const pillStatus = toPillStatus(submission.status);
  const isComplete = pillStatus === 'complete';
  const isProcessing = pillStatus === 'in-progress' || pillStatus === 'pending';
  const selectable = isComplete;
  const selected = useIsSelected(challengeId, submission.id);
  const { toggle } = useSelectionActions();
  const color = getAvatarColor(submission.candidateName);
  const repo = submission.submissionRepo;
  const formattedDate = formatDate(submission.createdAt);

  return (
    <li
      className={cn(
        'submission-row text-sm text-fg-muted',
        'rounded-lg border border-border-soft bg-card px-3 py-4 shadow-card',
        'md:rounded-none md:border-0 md:border-b md:border-border-soft md:bg-transparent md:p-0 md:px-5 md:py-4.5 md:text-base md:shadow-none md:transition-colors md:last:border-b-0 md:hover:bg-row-hover',
        selected &&
          'border-primary-strong/50 ring-2 ring-primary-strong/15 md:border-0 md:bg-primary-50/60 md:ring-0 md:hover:bg-primary-50',
      )}
    >
      <div className="submission-cell-select flex items-center">
        <Checkbox
          checked={selected}
          onCheckedChange={() => toggle(challengeId, submission)}
          disabled={!selectable}
          aria-label={
            selectable
              ? `Select ${submission.candidateName} for comparison`
              : `${submission.candidateName} has no review to compare yet`
          }
          title={
            selectable ? undefined : 'Only reviewed candidates can be compared'
          }
        />
      </div>

      <div className="submission-cell-avatar">
        <Avatar size="sm" aria-hidden="true">
          {submission.candidateAvatarUrl && (
            <AvatarImage
              src={submission.candidateAvatarUrl}
              alt={submission.candidateName}
            />
          )}
          <AvatarFallback className={cn('text-xs font-medium', color)}>
            {getInitials(submission.candidateName)}
          </AvatarFallback>
        </Avatar>
      </div>

      <div className="submission-cell-cand flex min-w-0 flex-col items-start md:flex-row md:items-center">
        {isComplete ? (
          <Link
            to="/challenges/$challengeId/submissions/$submissionId"
            params={{ challengeId, submissionId: submission.id }}
            search={(prev) => prev}
            className="max-w-full truncate rounded font-medium text-fg text-md hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {submission.candidateName}
            <span className="sr-only"> — open review</span>
          </Link>
        ) : (
          <span className="max-w-full truncate font-medium text-fg">
            {submission.candidateName}
          </span>
        )}
        {isProcessing ? (
          <StatusPill status={pillStatus} className="md:hidden" />
        ) : (
          <span className="text-2xs text-fg-faint md:hidden">
            {isComplete ? 'Reviewed ' : 'Submitted '}
            {formattedDate}
          </span>
        )}
      </div>

      <div className="submission-cell-repo group/repo hidden min-w-0 items-center gap-1 md:flex">
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate rounded font-mono text-xs text-fg-subtle hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:font-sans md:text-base md:text-primary"
        >
          {stripProtocol(repo)}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="Copy repo URL"
          className="hidden opacity-0 transition-opacity group-hover/repo:opacity-100 focus-visible:opacity-100 md:inline-flex"
          onClick={() => {
            void navigator.clipboard.writeText(repo);
            toast.success('Repo URL copied to clipboard');
          }}
        >
          <Icon name="copy" />
        </Button>
      </div>

      <div className="submission-cell-score">
        <ScorePill
          value={submission.score}
          scale={100}
          loading={false}
          className="md:hidden"
        />
        <ScorePill
          value={submission.score}
          scale={100}
          loading={isProcessing}
          className="hidden md:inline-flex"
        />
      </div>

      <div className="submission-cell-footer">
        <div className="submission-cell-date hidden text-fg-faint lg:block lg:text-base">
          {formattedDate}
        </div>
      </div>

      <div className="submission-cell-review hidden md:flex">
        {isComplete && (
          <LinkButton
            to="/challenges/$challengeId/submissions/$submissionId"
            params={{ challengeId, submissionId: submission.id }}
            search={(prev) => prev}
            variant="review"
          >
            <Icon name="eye" className="size-3" />
            Review
          </LinkButton>
        )}
      </div>

      <div className="submission-cell-menu flex justify-end">
        <SubmissionRowMenu submission={submission} challengeId={challengeId} />
      </div>
    </li>
  );
}
