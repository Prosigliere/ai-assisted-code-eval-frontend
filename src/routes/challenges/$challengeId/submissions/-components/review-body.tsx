import { SubmissionStatus, type SubmissionDetailDto } from '@/api/generated';
import { ResourceChip } from '@/components/ui/resource-chip';
import { StatusPill } from '@/components/ui/status-pill';
import { Skeleton } from '@/components/ui/skeleton';
import { toPillStatus } from '@/lib/submission-status';
import { stripProtocol, truncateMiddle } from '@/lib/repo';
import { SectionHeading } from './section-heading';
import { RubricScores } from './rubric-scores';
import { FollowUpQuestions } from './follow-up-questions';
import { ExpandableText } from '@/components/ui/expandable-text';

function LoadingState() {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

function PendingState({ submission }: { submission: SubmissionDetailDto }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <StatusPill status={toPillStatus(submission.status)} />
      <p className="text-sm text-fg-muted">
        {submission.status === SubmissionStatus.error
          ? 'The evaluation encountered an error.'
          : 'Evaluation is in progress. Results will appear here once complete.'}
      </p>
    </div>
  );
}

export function ReviewBody({
  submission,
}: {
  submission: SubmissionDetailDto | undefined;
}) {
  if (!submission) return <LoadingState />;

  const report = submission.report;
  if (report == null || submission.status !== SubmissionStatus.complete) {
    return <PendingState submission={submission} />;
  }

  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-3">
        <SectionHeading>Summary</SectionHeading>
        <ExpandableText
          text={report.summary}
          clampClassName="line-clamp-3"
          className="text-base leading-[1.6] text-fg-muted"
        />
      </section>

      <RubricScores scores={report.rubricScore} />

      <FollowUpQuestions questions={report.followUpQuestions} />

      <section className="flex flex-col gap-3">
        <SectionHeading>Submission</SectionHeading>
        <ResourceChip
          icon="github"
          label={truncateMiddle(stripProtocol(submission.submissionRepo), 45)}
          href={submission.submissionRepo}
        />
      </section>
    </div>
  );
}
