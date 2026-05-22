import { http, HttpResponse } from 'msw';
import type {
  ChallengeDetailDto,
  ChallengeDetailDtoReferenceRepository,
  ChallengeDetailDtoReviewGuidelineMd,
  CreateChallengeDto,
  UpdateChallengeDto,
} from '../../api/generated';
import { apiUrl } from '../config';
import { db, nextId, toChallengeListItem } from '../data/seed';

function notFound() {
  return HttpResponse.json(
    { statusCode: 404, message: 'Challenge not found', error: 'Not Found' },
    { status: 404 },
  );
}

export const challengeHandlers = [
  http.get(apiUrl('/challenges'), () => {
    return HttpResponse.json(db.challenges.map(toChallengeListItem));
  }),

  http.get(apiUrl('/challenges/:challengeId'), ({ params }) => {
    const key = String(params.challengeId);
    const challenge = db.challenges.find((c) => c.id === key || c.slug === key);
    if (!challenge) return notFound();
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

  http.put(apiUrl('/challenges/:challengeId'), async ({ params, request }) => {
    const key = String(params.challengeId);
    const challenge = db.challenges.find((c) => c.id === key || c.slug === key);
    if (!challenge) return notFound();

    const body = (await request.json()) as UpdateChallengeDto;

    if (body.name !== undefined) challenge.name = body.name;
    if (body.description !== undefined)
      challenge.description = body.description;
    if (body.specialty !== undefined) challenge.specialty = body.specialty;
    if (body.codeRepository !== undefined) {
      challenge.codeRepository = body.codeRepository;
    }
    if (body.referenceRepository !== undefined) {
      challenge.referenceRepository = (body.referenceRepository ||
        null) as ChallengeDetailDtoReferenceRepository;
    }
    if (body.reviewGuidelineMd !== undefined) {
      challenge.reviewGuidelineMd = (body.reviewGuidelineMd ||
        null) as ChallengeDetailDtoReviewGuidelineMd;
    }

    return HttpResponse.json(challenge);
  }),

  http.delete(apiUrl('/challenges/:challengeId'), ({ params }) => {
    const key = String(params.challengeId);
    const index = db.challenges.findIndex(
      (c) => c.id === key || c.slug === key,
    );
    if (index === -1) return notFound();

    const [removed] = db.challenges.splice(index, 1);
    db.submissions.delete(removed.id);
    return HttpResponse.json(removed);
  }),
];
