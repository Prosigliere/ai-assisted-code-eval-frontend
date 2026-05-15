import type { SubmissionStatus } from '@/api/generated';
import type { Status } from '@/components/ui/status-pill';

const statusMap: Record<SubmissionStatus, Status> = {
  pending: 'pending',
  in_progress: 'in-progress',
  complete: 'complete',
  error: 'failed',
};

const labelMap: Record<SubmissionStatus, string> = {
  pending: 'Pending',
  in_progress: 'In progress',
  complete: 'Complete',
  error: 'Failed',
};

export function toPillStatus(status: SubmissionStatus): Status {
  return statusMap[status];
}

export function statusLabel(status: SubmissionStatus): string {
  return labelMap[status];
}

const terminalStatuses: ReadonlySet<SubmissionStatus> = new Set([
  'complete',
  'error',
]);

export function isTerminal(status: SubmissionStatus): boolean {
  return terminalStatuses.has(status);
}
