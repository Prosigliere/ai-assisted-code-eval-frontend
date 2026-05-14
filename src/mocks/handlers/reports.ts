import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';
import { db } from '../data/seed';

export const reportHandlers = [
  http.get(apiUrl('/submissions/:submissionId/report'), ({ params }) => {
    const { submissionId } = params;
    const sid = String(submissionId);

    const submission = db.submissions.find((s) => s.id === sid);
    if (!submission || submission.status !== 'completed') {
      return HttpResponse.json(
        {
          statusCode: 404,
          message: 'Report not yet available (evaluation must complete first)',
        },
        { status: 404 },
      );
    }

    const report = db.reports.get(sid);
    if (!report) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Report not found' },
        { status: 404 },
      );
    }

    return HttpResponse.json(report);
  }),
];
