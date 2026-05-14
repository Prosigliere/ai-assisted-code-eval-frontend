import { healthHandlers } from './health';
import { userHandlers } from './users';
import { challengeHandlers } from './challenges';
import { submissionHandlers } from './submissions';
import { evaluationHandlers } from './evaluations';
import { reportHandlers } from './reports';
import { interviewQuestionHandlers } from './interview-questions';

export const handlers = [
  ...healthHandlers,
  ...userHandlers,
  ...challengeHandlers,
  ...submissionHandlers,
  ...evaluationHandlers,
  ...reportHandlers,
  ...interviewQuestionHandlers,
];
