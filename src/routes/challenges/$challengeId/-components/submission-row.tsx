import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import { SubmissionStatus, type SubmissionDto } from '@/api/generated';
import { toPillStatus } from '@/lib/submission-status';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { stripProtocol, truncateMiddle } from '@/lib/repo';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/ui/link-button';
import { ScorePill } from '@/components/ui/score-pill';
import { StatusPill } from '@/components/ui/status-pill';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { TableCell, TableRow } from '@/components/ui/table';
import { SubmissionRowMenu } from './submission-row-menu';

export function SubmissionRow({
  submission,
  challengeId,
}: {
  submission: SubmissionDto;
  challengeId: string;
}) {
  const isComplete = submission.status === SubmissionStatus.complete;
  const color = getAvatarColor(submission.candidateName);

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar size="sm" aria-hidden="true">
            <AvatarFallback className={cn('text-xs font-medium', color)}>
              {getInitials(submission.candidateName)}
            </AvatarFallback>
          </Avatar>
          {isComplete ? (
            <Link
              to="/challenges/$challengeId/submissions/$submissionId"
              params={{ challengeId, submissionId: submission.id }}
              search={(prev) => prev}
              className="rounded font-medium text-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {submission.candidateName}
              <span className="sr-only"> — open review</span>
            </Link>
          ) : (
            <span className="font-medium text-fg">
              {submission.candidateName}
            </span>
          )}
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <div className="group/repo flex items-center gap-1">
          <a
            href={submission.submissionRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {truncateMiddle(stripProtocol(submission.submissionRepo), 35)}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Copy repo URL"
            className="opacity-0 transition-opacity group-hover/repo:opacity-100 focus-visible:opacity-100"
            onClick={() => {
              void navigator.clipboard.writeText(submission.submissionRepo);
              toast.success('Repo URL copied to clipboard');
            }}
          >
            <Icon name="copy" />
          </Button>
        </div>
      </TableCell>
      <TableCell>
        <ScorePill value={submission.score} scale={100} />
      </TableCell>
      <TableCell>
        <StatusPill status={toPillStatus(submission.status)} />
      </TableCell>
      <TableCell className="hidden text-fg-subtle lg:table-cell">
        {formatDate(submission.createdAt)}
      </TableCell>
      <TableCell className="hidden sm:table-cell">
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
      </TableCell>
      <TableCell>
        <SubmissionRowMenu submission={submission} challengeId={challengeId} />
      </TableCell>
    </TableRow>
  );
}
