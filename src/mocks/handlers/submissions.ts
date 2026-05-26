import { http, HttpResponse } from 'msw';
import {
  SubmissionStatus,
  type CreateSubmissionDto,
  type PaginatedSubmissionsDto,
  type SubmissionDto,
} from '../../api/generated';
import { ScoreBandThreshold } from '../../api/generated';
import { apiUrl } from '../config';
import {
  db,
  findSubmissionById,
  nextId,
  toSubmissionDetail,
  triggerEvaluation,
} from '../data/seed';

function matchesScore(score: number | null, band: string | null): boolean {
  if (!band) return true;
  if (band === 'unscored') return score === null;
  if (score === null) return false;
  if (band === 'strong') return score >= ScoreBandThreshold.STRONG;
  if (band === 'mid')
    return score >= ScoreBandThreshold.MID && score < ScoreBandThreshold.STRONG;
  if (band === 'weak') return score < ScoreBandThreshold.MID;
  return true;
}

function resolveChallenge(idOrSlug: string) {
  return db.challenges.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export const submissionHandlers = [
  http.post(
    apiUrl('/challenges/:challengeId/submissions'),
    async ({ params, request }) => {
      const key = String(params.challengeId);
      const challenge = resolveChallenge(key);
      if (!challenge) {
        return HttpResponse.json(
          {
            statusCode: 404,
            message: 'Challenge not found',
            error: 'Not Found',
          },
          { status: 404 },
        );
      }

      const body = (await request.json()) as CreateSubmissionDto;
      const submission: SubmissionDto = {
        id: nextId('s'),
        candidateName: body.candidateName,
        candidateAvatarUrl: null,
        submissionRepo: body.submissionRepo,
        status: SubmissionStatus.pending,
        score: null,
        createdAt: new Date().toISOString(),
      };

      const existing = db.submissions.get(challenge.id) ?? [];
      existing.push(submission);
      db.submissions.set(challenge.id, existing);

      challenge.candidateCount = existing.length;

      const response = HttpResponse.json({ ...submission }, { status: 201 });
      triggerEvaluation(submission.id);
      return response;
    },
  ),

  http.get(
    apiUrl('/challenges/:challengeId/submissions'),
    ({ params, request }) => {
      const key = String(params.challengeId);
      const challenge = resolveChallenge(key);
      const subs = challenge ? (db.submissions.get(challenge.id) ?? []) : [];

      const url = new URL(request.url);
      const limit = Math.min(
        Math.max(Number(url.searchParams.get('limit') ?? 5), 1),
        50,
      );
      const offset = Math.max(Number(url.searchParams.get('offset') ?? 0), 0);
      const sortBy = url.searchParams.get('sortBy') ?? 'createdAt';
      const sortOrder = url.searchParams.get('sortOrder') ?? 'desc';
      const query = (url.searchParams.get('search') ?? '').trim().toLowerCase();
      const status = url.searchParams.get('status');
      const score = url.searchParams.get('score');

      const filtered = subs.filter((s) => {
        if (status && s.status !== status) return false;
        if (!matchesScore(s.score, score)) return false;
        if (
          query &&
          !s.candidateName.toLowerCase().includes(query) &&
          !s.submissionRepo.toLowerCase().includes(query)
        ) {
          return false;
        }
        return true;
      });

      const sorted = [...filtered].sort((a, b) => {
        if (sortBy === 'score') {
          if (a.score == null && b.score == null) return 0;
          if (a.score == null) return 1;
          if (b.score == null) return -1;
          return sortOrder === 'asc' ? a.score - b.score : b.score - a.score;
        }
        const aVal = a[sortBy as keyof SubmissionDto] ?? '';
        const bVal = b[sortBy as keyof SubmissionDto] ?? '';
        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });

      const page = sorted.slice(offset, offset + limit);
      const result: PaginatedSubmissionsDto = {
        items: page,
        total: filtered.length,
        limit,
        offset,
      };
      return HttpResponse.json(result);
    },
  ),

  http.get(apiUrl('/submissions/:submissionId'), ({ params }) => {
    const found = findSubmissionById(String(params.submissionId));
    if (!found) {
      return HttpResponse.json(
        {
          statusCode: 404,
          message: 'Submission not found',
          error: 'Not Found',
        },
        { status: 404 },
      );
    }
    return HttpResponse.json(toSubmissionDetail(found.submission));
  }),

  http.delete(apiUrl('/submissions/:submissionId'), ({ params }) => {
    const submissionId = String(params.submissionId);
    const found = findSubmissionById(submissionId);
    if (!found) {
      return HttpResponse.json(
        {
          statusCode: 404,
          message: 'Submission not found',
          error: 'Not Found',
        },
        { status: 404 },
      );
    }

    const { submission, challengeId } = found;
    const remaining = (db.submissions.get(challengeId) ?? []).filter(
      (s) => s.id !== submissionId,
    );
    db.submissions.set(challengeId, remaining);
    db.reports.delete(submissionId);

    const challenge = db.challenges.find((c) => c.id === challengeId);
    if (challenge) challenge.candidateCount = remaining.length;

    return HttpResponse.json(submission);
  }),

  http.post(apiUrl('/submissions/:submissionId/re-evaluate'), ({ params }) => {
    const submissionId = String(params.submissionId);
    const found = findSubmissionById(submissionId);
    if (!found) {
      return HttpResponse.json(
        {
          statusCode: 404,
          message: 'Submission not found',
          error: 'Not Found',
        },
        { status: 404 },
      );
    }
    db.reports.delete(submissionId);
    return HttpResponse.json(triggerEvaluation(submissionId));
  }),
];
