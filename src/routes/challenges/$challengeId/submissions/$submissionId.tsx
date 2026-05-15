import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getGetSubmissionQueryOptions,
  getGetSubmissionQueryKey,
  getListChallengeSubmissionsQueryKey,
  useGetSubmission,
  useEvaluateSubmission,
  type SubmissionDetailDto,
  type RubricScoresDto,
} from '@/api/generated';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/components/ui/progress';
import { ResourceChip } from '@/components/ui/resource-chip';
import { StatusPill } from '@/components/ui/status-pill';
import { Skeleton } from '@/components/ui/skeleton';
import { scoreTone } from '@/lib/scoreTone';
import { isTerminal, toPillStatus } from '@/lib/submission-status';
import { stripProtocol, truncateMiddle } from '@/lib/repo';
import { RefreshCw, Download } from 'lucide-react';

const POLL_INTERVAL = 3_000;

const RUBRIC_LABELS: Record<keyof RubricScoresDto, string> = {
  codeQuality: 'Code Quality',
  architecture: 'Architecture',
  testingAndCoverage: 'Testing & Coverage',
  readability: 'Readability',
  problemSolving: 'Problem Solving',
};

type Tone = 'green' | 'amber' | 'red';

function scoreToneForBar(value: number): Tone {
  if (value >= 80) return 'green';
  if (value >= 65) return 'amber';
  return 'red';
}

function scoreToneColor(value: number | null): string {
  if (value == null) return 'text-fg-faint';
  const tone = scoreTone(value, 100);
  const map: Record<string, string> = {
    green: 'text-score-green-fg',
    amber: 'text-score-amber-fg',
    red: 'text-score-red-fg',
    gray: 'text-fg-faint',
  };
  return map[tone] ?? 'text-fg-faint';
}

function ReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const isComplete = (s: SubmissionDetailDto) => isTerminal(s.status);

  const result = useGetSubmission(submissionId, {
    query: {
      refetchInterval: (query) => {
        const resp = query.state.data;
        if (!resp || resp.status !== 200) return POLL_INTERVAL;
        const sub = resp.data as SubmissionDetailDto;
        if (isComplete(sub)) return false;
        return POLL_INTERVAL;
      },
    },
  });

  const submission =
    result.data && result.data.status === 200
      ? (result.data.data as SubmissionDetailDto)
      : undefined;

  const evaluateMutation = useEvaluateSubmission();

  const handleClose = () => {
    void navigate({ to: '/challenges/$challengeId', params: { challengeId } });
  };

  const handleRerun = () => {
    evaluateMutation.mutate(
      { submissionId },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getGetSubmissionQueryKey(submissionId),
          });
          void queryClient.invalidateQueries({
            queryKey: getListChallengeSubmissionsQueryKey(challengeId),
          });
          toast.success('Re-evaluation started');
        },
        onError: () => {
          toast.error('Failed to start re-evaluation');
        },
      },
    );
  };

  const handleExportPdf = () => {
    toast.info('PDF export coming soon');
  };

  const report = submission?.report ?? null;
  const hasReport = submission != null && report != null && submission.status === 'complete';

  return (
    <Sheet open onOpenChange={(open) => { if (!open) handleClose(); }}>
      <SheetContent
        side="right"
        className="w-[560px] sm:max-w-[560px] flex flex-col"
        showCloseButton
      >
        {/* Header */}
        <SheetHeader className="gap-1 p-[--spacing-drawer] pb-0">
          <SheetTitle>Review</SheetTitle>
          {submission ? (
            <>
              <SheetDescription>{submission.candidateName}</SheetDescription>
              <div className="mt-2 flex items-baseline gap-0.5 font-bold tracking-tight tabular-nums">
                <span className={`text-hero leading-none ${scoreToneColor(submission.score)}`}>
                  {submission.score != null ? submission.score : '—'}
                </span>
                <span className="text-xl text-fg-faint">/100</span>
              </div>
              {!hasReport && (
                <div className="mt-2">
                  <StatusPill status={toPillStatus(submission.status)} />
                </div>
              )}
            </>
          ) : (
            <>
              <Skeleton className="h-4 w-40 mt-1" />
              <Skeleton className="h-10 w-24 mt-2" />
            </>
          )}
        </SheetHeader>

        <Separator className="mx-[--spacing-drawer] mt-4 w-auto" />

        {/* Body */}
        <ScrollArea className="flex-1 min-h-0">
          <div className="flex flex-col gap-7 p-[--spacing-drawer]">
            {hasReport ? (
              <>
                {/* Summary */}
                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-fg-faint mb-3">
                    Summary
                  </h4>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {report.summary}
                  </p>
                </section>

                {/* Rubric Scores */}
                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-fg-faint mb-3">
                    Rubric Scores
                  </h4>
                  <div className="flex flex-col gap-4">
                    {(Object.keys(RUBRIC_LABELS) as (keyof RubricScoresDto)[]).map(
                      (key) => {
                        const value = report.rubricScore[key];
                        return (
                          <Progress
                            key={key}
                            value={value}
                            tone={scoreToneForBar(value)}
                          >
                            <ProgressLabel>{RUBRIC_LABELS[key]}</ProgressLabel>
                            <ProgressValue />
                          </Progress>
                        );
                      },
                    )}
                  </div>
                </section>

                {/* Follow-up Questions */}
                {report.followUpQuestions.length > 0 && (
                  <section>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-fg-faint mb-3">
                      Suggested Follow-up Questions
                    </h4>
                    <ol className="flex flex-col gap-2.5 list-none p-0 m-0 counter-reset-[q]">
                      {report.followUpQuestions.map((q, i) => (
                        <li
                          key={i}
                          className="relative rounded-md border border-border-soft bg-table-head py-3 pr-3.5 pl-11 text-sm leading-relaxed text-fg-muted"
                        >
                          <span className="absolute left-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary-50 text-2xs font-bold text-primary-700">
                            {i + 1}
                          </span>
                          {q}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {/* Submission Repo Chip */}
                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-fg-faint mb-3">
                    Submission
                  </h4>
                  <ResourceChip
                    icon="github"
                    label={truncateMiddle(stripProtocol(submission.submissionRepo), 45)}
                    href={submission.submissionRepo}
                  />
                </section>
              </>
            ) : submission ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <StatusPill status={toPillStatus(submission.status)} />
                <p className="text-sm text-fg-muted">
                  {submission.status === 'error'
                    ? 'The evaluation encountered an error.'
                    : 'Evaluation is in progress. Results will appear here once complete.'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            )}
          </div>
        </ScrollArea>

        <Separator />

        {/* Footer */}
        <SheetFooter className="flex-row justify-end gap-2.5 bg-subtle-bg p-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRerun}
            disabled={evaluateMutation.isPending}
          >
            <RefreshCw
              className={evaluateMutation.isPending ? 'animate-spin' : ''}
              data-icon="inline-start"
            />
            Re-run review
          </Button>
          <Button variant="secondary" size="sm" onClick={handleExportPdf}>
            <Download data-icon="inline-start" />
            Export PDF
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function ReviewDrawerError({ error }: { error: Error }) {
  return (
    <Sheet open>
      <SheetContent side="right" className="w-[560px] sm:max-w-[560px] flex flex-col" showCloseButton>
        <SheetHeader className="gap-1 p-[--spacing-drawer] pb-0">
          <SheetTitle>Review</SheetTitle>
          <SheetDescription>Unable to load submission</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <p className="text-sm text-destructive">{error.message || 'An unexpected error occurred.'}</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: ReviewDrawer,
  errorComponent: ({ error }) => <ReviewDrawerError error={error as Error} />,
});
