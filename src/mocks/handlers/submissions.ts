import type { Evaluation, Submission } from '../../api/generated';
import { db, nextId, withSubmissionStatus } from '../data/seed';
import { createCrudHandlers } from './factory';

export const submissionHandlers = createCrudHandlers<Submission>({
  basePath: '/submissions',
  db: () => db.submissions,
  resourceName: 'Submission',
  filters: [{ paramName: 'challengeId', field: 'challengeId' }],
  transform: withSubmissionStatus,
  onCreate: (body) => {
    const submission: Submission = {
      id: nextId('s'),
      challengeId: String(body.challengeId),
      candidateName: String(body.candidateName),
      repositoryUrl: String(body.repositoryUrl),
      status: 'pending',
      score: null,
      createdAt: new Date().toISOString(),
    };
    db.submissions.push(submission);
    return submission;
  },
  onPostCreate: (submission) => {
    const evaluation: Evaluation = {
      id: nextId('e'),
      submissionId: submission.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    db.evaluations.set(submission.id, evaluation);
  },
});
