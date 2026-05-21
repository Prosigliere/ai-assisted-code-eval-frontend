import { SubmissionStatus, type SubmissionDto } from '@/api/generated';

export const POLL_INTERVAL = 3_000;

/**
 * `refetchInterval` for the submissions list: poll only while at least one
 * submission is actively being evaluated. `pending` submissions are idle
 * until something kicks them off, so they don't justify polling.
 */
export function pollWhileListPending(
  submissions: SubmissionDto[] | undefined,
): number | false {
  if (!submissions || submissions.length === 0) return false;
  return submissions.some((s) => s.status === SubmissionStatus.in_progress)
    ? POLL_INTERVAL
    : false;
}

/**
 * `refetchInterval` for a single submission (the review drawer). Polls only
 * while the evaluation is actively running.
 */
export function pollWhileSubmissionPending(
  status: SubmissionStatus | undefined,
): number | false {
  return status === SubmissionStatus.in_progress ? POLL_INTERVAL : false;
}
