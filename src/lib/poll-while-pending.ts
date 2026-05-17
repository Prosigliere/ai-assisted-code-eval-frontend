import type { SubmissionDto, SubmissionStatus } from '@/api/generated';
import { isTerminal } from '@/lib/submission-status';

export const POLL_INTERVAL = 3_000;

/**
 * `refetchInterval` for the submissions list: poll while any submission is
 * still being evaluated, otherwise stop.
 */
export function pollWhileListPending(
  submissions: SubmissionDto[] | undefined,
): number | false {
  if (!submissions || submissions.length === 0) return false;
  return submissions.some((s) => !isTerminal(s.status)) ? POLL_INTERVAL : false;
}

/**
 * `refetchInterval` for a single submission (the review drawer). Polls until
 * the submission reaches a terminal status; keeps polling while the status is
 * unknown (request not yet resolved / errored).
 */
export function pollWhileSubmissionPending(
  status: SubmissionStatus | undefined,
): number | false {
  if (status && isTerminal(status)) return false;
  return POLL_INTERVAL;
}
