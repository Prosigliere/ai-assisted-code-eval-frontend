import { SubmissionStatus } from '@/api/generated';
import { statusLabels, type Status } from '@/components/ui/status-pill';

const statusMap: Record<SubmissionStatus, Status> = {
  [SubmissionStatus.pending]: 'pending',
  [SubmissionStatus.in_progress]: 'in-progress',
  [SubmissionStatus.complete]: 'complete',
  [SubmissionStatus.error]: 'failed',
};

export function toPillStatus(status: SubmissionStatus): Status {
  return statusMap[status];
}

export function statusLabel(status: SubmissionStatus): string {
  return statusLabels[statusMap[status]];
}

const terminalStatuses: ReadonlySet<SubmissionStatus> = new Set([
  SubmissionStatus.complete,
  SubmissionStatus.error,
]);

export function isTerminal(status: SubmissionStatus): boolean {
  return terminalStatuses.has(status);
}
