import type { SubmissionDto, SubmissionStatus } from '../../api/generated';
import { db, nextId, resolveSubmissionEvaluation, withSubmissionStatus } from '../data/seed';
import { createCrudHandlers } from './factory';

export const submissionHandlers = createCrudHandlers<SubmissionDto>({
  basePath: '/submissions',
  db: () => db.submissions,
  resourceName: 'Submission',
  filters: [
    { paramName: 'challengeId', field: 'challengeId' },
    { paramName: 'userId', field: 'userId' },
  ],
  transform: withSubmissionStatus,
  onCreate: (body) => {
    const now = new Date().toISOString();
    const submission: SubmissionDto = {
      id: nextId('s'),
      userId: String(body.userId ?? 'u1'),
      challengeId: String(body.challengeId),
      submissionRepo: String(body.submissionRepo ?? ''),
      status: 'pending' as SubmissionStatus,
      score: null,
      createdAt: now,
      updatedAt: now,
    };
    db.submissions.push(submission);
    return submission;
  },
  onPostCreate: (submission) => {
    resolveSubmissionEvaluation(submission.id);
  },
});
