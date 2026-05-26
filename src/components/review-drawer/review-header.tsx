import type { SubmissionDetailDto } from '@/api/generated';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Icon } from '@/components/ui/icon';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { scoreToneColor } from '@/lib/rubric';
import { cn } from '@/lib/utils';

interface ReviewHeaderProps {
  submission: SubmissionDetailDto | undefined;
  onClose: () => void;
}

const HEADER_CLASS =
  'flex items-center justify-between gap-4 border-b border-border-soft px-5 pt-6 pb-5 sm:px-8 sm:pt-7';
const TITLE_CLASS =
  'text-2xl font-semibold leading-normal tracking-[-0.22px] text-fg sm:text-3xl';
const LABEL_CLASS =
  'text-xs font-medium uppercase leading-normal tracking-[0.72px] text-fg-subtle';

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClose}
      className="flex size-8 items-center justify-center rounded-md text-fg-subtle transition-colors hover:bg-subtle-bg hover:text-fg"
    >
      <Icon name="x" className="size-4.5" />
    </button>
  );
}

function LoadingState({ onClose }: { onClose: () => void }) {
  return (
    <div className={HEADER_CLASS}>
      <div className="flex min-w-0 items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="flex min-w-0 flex-col gap-1">
          <span className={LABEL_CLASS}>Review</span>
          <SheetTitle className={TITLE_CLASS}>
            <Skeleton className="h-8 w-40" />
          </SheetTitle>
          <SheetDescription className="sr-only">
            AI-assisted review details for this submission.
          </SheetDescription>
        </div>
      </div>
      <CloseButton onClose={onClose} />
    </div>
  );
}

export function ReviewHeader({ submission, onClose }: ReviewHeaderProps) {
  if (!submission) return <LoadingState onClose={onClose} />;

  return (
    <div className={HEADER_CLASS}>
      <div className="flex min-w-0 items-center gap-3">
        <Avatar size="lg" aria-hidden="true">
          {submission.candidateAvatarUrl && (
            <AvatarImage
              src={submission.candidateAvatarUrl}
              alt={submission.candidateName}
            />
          )}
          <AvatarFallback
            className={cn(
              'text-sm font-medium',
              getAvatarColor(submission.candidateName),
            )}
          >
            {getInitials(submission.candidateName)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col gap-1">
          <span className={LABEL_CLASS}>Review</span>
          <SheetTitle className={TITLE_CLASS}>
            {submission.candidateName}
          </SheetTitle>
          <SheetDescription className="sr-only">
            AI-assisted review details for this submission.
          </SheetDescription>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {submission.score != null && (
          <div
            className={cn(
              'flex items-baseline gap-0.5 font-bold tracking-[-0.42px]',
              scoreToneColor(submission.score),
            )}
          >
            <span className="sr-only">
              Overall score {(submission.score / 10).toFixed(1)} out of 10
            </span>
            <span
              aria-hidden="true"
              className="text-display leading-none sm:text-hero sm:leading-11"
            >
              {(submission.score / 10).toFixed(1)}
            </span>
            <span
              aria-hidden="true"
              className="text-base leading-normal text-fg-subtle sm:text-xl"
            >
              /10
            </span>
          </div>
        )}
        <CloseButton onClose={onClose} />
      </div>
    </div>
  );
}
