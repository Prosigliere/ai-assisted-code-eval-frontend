import { authHandlers } from './auth';
import { healthHandlers } from './health';
import { userHandlers } from './users';
import { challengeHandlers } from './challenges';
import { submissionHandlers } from './submissions';

export const handlers = [
  ...authHandlers,
  ...healthHandlers,
  ...userHandlers,
  ...challengeHandlers,
  ...submissionHandlers,
];
