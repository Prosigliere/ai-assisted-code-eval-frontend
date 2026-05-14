import type { Challenge } from '../../api/generated';
import { db, nextId, withChallengeStats } from '../data/seed';
import { createCrudHandlers } from './factory';

export const challengeHandlers = createCrudHandlers<Challenge>({
  basePath: '/challenges',
  db: () => db.challenges,
  resourceName: 'Challenge',
  transform: withChallengeStats,
  onCreate: (body) => {
    const challenge: Challenge = {
      id: nextId('c'),
      name: String(body.name),
      description: String(body.description),
      tag: String(body.tag),
      challengeRepoUrl: String(body.challengeRepoUrl),
      referenceRepoUrl: String(body.referenceRepoUrl),
      guidelineFilename: String(body.guidelineFilename),
      candidateCount: 0,
      avgScore: null,
      createdAt: new Date().toISOString(),
    };
    db.challenges.push(challenge);
    return challenge;
  },
});
