import { SubmissionStatus, type SubmissionDto } from '@/api/generated';
import { isTerminal } from './submission-status';

export const POLL_INTERVAL = 3_000;

export function pollWhileListPending(
  submissions: SubmissionDto[] | undefined,
): number | false {
  if (!submissions || submissions.length === 0) return false;
  return submissions.some((s) => !isTerminal(s.status)) ? POLL_INTERVAL : false;
}

export function pollWhileSubmissionPending(
  status: SubmissionStatus | undefined,
): number | false {
  return status && !isTerminal(status) ? POLL_INTERVAL : false;
}
