import { http, HttpResponse } from 'msw';
import type {
  ChallengeDetailDto,
  ChallengeDetailDtoReferenceRepository,
  ChallengeDetailDtoReviewGuidelineMd,
  CreateChallengeDto,
} from '../../api/generated';
import { apiUrl } from '../config';
import { db, nextId, toChallengeListItem } from '../data/seed';

export const challengeHandlers = [
  http.get(apiUrl('/challenges'), () => {
    return HttpResponse.json(db.challenges.map(toChallengeListItem));
  }),

  http.get(apiUrl('/challenges/:challengeId'), ({ params }) => {
    const key = String(params.challengeId);
    const challenge = db.challenges.find((c) => c.id === key || c.slug === key);
    if (!challenge) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Challenge not found', error: 'Not Found' },
        { status: 404 },
      );
    }
    return HttpResponse.json(challenge);
  }),

  http.post(apiUrl('/challenges'), async ({ request }) => {
    const body = (await request.json()) as CreateChallengeDto;
    const id = nextId('c');
    const slug =
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || id;
    const challenge: ChallengeDetailDto = {
      id,
      slug,
      name: body.name,
      description: body.description,
      specialty: body.specialty,
      codeRepository: body.codeRepository,
      referenceRepository: (body.referenceRepository ??
        null) as ChallengeDetailDtoReferenceRepository,
      reviewGuidelineMd: (body.reviewGuidelineMd ??
        null) as ChallengeDetailDtoReviewGuidelineMd,
      candidateCount: 0,
      averageScore: null,
      createdAt: new Date().toISOString(),
    };
    db.challenges.push(challenge);
    return HttpResponse.json(challenge, { status: 201 });
  }),
];
