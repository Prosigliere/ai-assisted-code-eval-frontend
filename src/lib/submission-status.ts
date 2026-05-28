import { SubmissionStatus } from '@/api/generated';

export type PillStatus = 'complete' | 'in-progress' | 'pending' | 'failed';

export const pillStatusLabels: Record<PillStatus, string> = {
  complete: 'Complete',
  'in-progress': 'In progress',
  pending: 'Pending',
  failed: 'Failed',
};

const statusMap: Record<SubmissionStatus, PillStatus> = {
  [SubmissionStatus.pending]: 'pending',
  [SubmissionStatus.in_progress]: 'in-progress',
  [SubmissionStatus.complete]: 'complete',
  [SubmissionStatus.error]: 'failed',
};

export function toPillStatus(status: SubmissionStatus): PillStatus {
  return statusMap[status];
}

export function statusLabel(status: SubmissionStatus): string {
  return pillStatusLabels[statusMap[status]];
}

const terminalStatuses: ReadonlySet<SubmissionStatus> = new Set([
  SubmissionStatus.complete,
  SubmissionStatus.error,
]);

export function isTerminal(status: SubmissionStatus): boolean {
  return terminalStatuses.has(status);
}
