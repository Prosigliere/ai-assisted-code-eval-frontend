import type { EvaluationDto, SubmissionDto } from '../../api/generated';
import { db, nextId, withSubmissionStatus } from '../data/seed';
import { createCrudHandlers } from './factory';

export const submissionHandlers = createCrudHandlers<SubmissionDto>({
  basePath: '/submissions',
  db: () => db.submissions,
  resourceName: 'Submission',
  filters: [{ paramName: 'challengeId', field: 'challengeId' }],
  transform: withSubmissionStatus,
  onCreate: (body) => {
    const now = new Date().toISOString();
    const submission: SubmissionDto = {
      id: nextId('s'),
      userId: String(body.userId ?? 'u1'),
      challengeId: String(body.challengeId),
      candidateName: String(body.candidateName),
      submissionRepo: String(body.submissionRepo ?? body.repositoryUrl ?? ''),
      status: 'pending' as SubmissionDto['status'],
      score: null,
      createdAt: now,
      updatedAt: now,
    };
    db.submissions.push(submission);
    return submission;
  },
  onPostCreate: (submission) => {
    const evaluation: EvaluationDto = {
      id: nextId('e'),
      submissionId: submission.id,
      status: 'pending' as EvaluationDto['status'],
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    db.evaluations.set(submission.id, evaluation);
  },
});
