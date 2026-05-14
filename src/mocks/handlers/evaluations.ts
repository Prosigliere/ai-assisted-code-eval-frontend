import { http, HttpResponse } from 'msw';
import type { EvaluationDto } from '../../api/generated';
import { apiUrl } from '../config';
import { db, nextId, resolveEvaluationStatus } from '../data/seed';

export const evaluationHandlers = [
  http.post(apiUrl('/submissions/:submissionId/evaluate'), ({ params }) => {
    const { submissionId } = params;
    const sid = String(submissionId);

    const submission = db.submissions.find((s) => s.id === sid);
    if (!submission) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Submission not found' },
        { status: 404 },
      );
    }

    const existing = db.evaluations.get(sid);
    if (existing && (existing.status === 'running' || existing.status === 'completed')) {
      if (existing.status === 'completed') {
        db.evaluations.delete(sid);
        db.reports.delete(sid);
        db.interviewQuestions.delete(sid);
      } else {
        return HttpResponse.json(
          { statusCode: 409, message: 'Evaluation already in progress' },
          { status: 409 },
        );
      }
    }

    const evaluation: EvaluationDto = {
      id: existing?.id ?? nextId('e'),
      submissionId: sid,
      status: 'running' as EvaluationDto['status'],
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    db.evaluations.set(sid, evaluation);

    resolveEvaluationStatus(sid);

    return HttpResponse.json(evaluation, { status: 202 });
  }),

  http.get(apiUrl('/submissions/:submissionId/evaluation'), ({ params }) => {
    const { submissionId } = params;
    const sid = String(submissionId);

    const evaluation = db.evaluations.get(sid);
    if (!evaluation) {
      return HttpResponse.json(
        { statusCode: 404, message: 'No evaluation found for this submission' },
        { status: 404 },
      );
    }

    return HttpResponse.json(evaluation);
  }),
];
