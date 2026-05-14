import type { ChallengeDto } from '../../api/generated';
import { db, nextId, withChallengeStats } from '../data/seed';
import { createCrudHandlers } from './factory';

export const challengeHandlers = createCrudHandlers<ChallengeDto>({
  basePath: '/challenges',
  db: () => db.challenges,
  resourceName: 'Challenge',
  transform: withChallengeStats,
  onCreate: (body) => {
    const now = new Date().toISOString();
    const challenge: ChallengeDto = {
      id: nextId('c'),
      userId: String(body.userId ?? 'u1'),
      name: String(body.name),
      description: String(body.description),
      tag: String(body.tag ?? ''),
      challengeRepoUrl: String(body.challengeRepoUrl),
      referenceRepoUrl: String(body.referenceRepoUrl),
      guidelineFilename: String(body.guidelineFilename ?? ''),
      specialty: String(body.tag ?? ''),
      createdAt: now,
      updatedAt: now,
    };
    db.challenges.push(challenge);
    return challenge;
  },
});
