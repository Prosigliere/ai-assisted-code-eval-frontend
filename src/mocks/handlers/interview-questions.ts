import { http, HttpResponse } from 'msw';
import type { InterviewQuestion } from '../../api/generated';
import { apiUrl } from '../config';
import { db, nextId } from '../data/seed';

export const interviewQuestionHandlers = [
  http.post(apiUrl('/submissions/:submissionId/interview-questions'), ({ params }) => {
    const { submissionId } = params;
    const sid = String(submissionId);

    const report = db.reports.get(sid);
    if (!report) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Report not found — evaluation must complete first' },
        { status: 404 },
      );
    }

    const categories = ['clarification', 'hypothetical', 'deep_dive'] as const;
    const questions: InterviewQuestion[] = report.followUpQuestions.map(
      (q, i) => ({
        id: nextId('iq'),
        submissionId: sid,
        category: categories[i % categories.length],
        question: q,
        context: null,
        createdAt: new Date().toISOString(),
      }),
    );

    db.interviewQuestions.set(sid, questions);
    return HttpResponse.json(questions, { status: 201 });
  }),

  http.get(apiUrl('/submissions/:submissionId/interview-questions'), ({ params }) => {
    const { submissionId } = params;
    const sid = String(submissionId);

    const submission = db.submissions.find((s) => s.id === sid);
    if (!submission) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Submission not found' },
        { status: 404 },
      );
    }

    const questions = db.interviewQuestions.get(sid) ?? [];
    return HttpResponse.json(questions);
  }),
];
