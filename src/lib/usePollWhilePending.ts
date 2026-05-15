import type { SubmissionDto } from '@/api/generated';
import { isTerminal } from '@/lib/submission-status';

const POLL_INTERVAL = 3_000;

export function pollWhilePending(
  submissions: SubmissionDto[] | undefined,
): number | false {
  if (!submissions || submissions.length === 0) return false;
  const hasNonTerminal = submissions.some((s) => !isTerminal(s.status));
  return hasNonTerminal ? POLL_INTERVAL : false;
}
