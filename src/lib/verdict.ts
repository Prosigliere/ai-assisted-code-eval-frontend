import { SCORE_MID_MIN, SCORE_STRONG_MIN, type ScoreTone } from './scoreTone';

export interface Verdict {
  label: string;
  tone: ScoreTone;
}

const STRONG_HIRE_MIN = 8.5;
const HIRE_MIN = SCORE_STRONG_MIN;
const LEAN_HIRE_MIN = SCORE_MID_MIN;
const MIXED_MIN = 5.5;

export function verdictFor(
  score: number | null | undefined,
  scale: 10 | 100 = 100,
): Verdict {
  if (score == null) return { label: 'Pending', tone: 'gray' };
  const value = scale === 100 ? score / 10 : score;
  if (value >= STRONG_HIRE_MIN) return { label: 'Strong hire', tone: 'green' };
  if (value >= HIRE_MIN) return { label: 'Hire', tone: 'green' };
  if (value >= LEAN_HIRE_MIN) return { label: 'Lean hire', tone: 'amber' };
  if (value >= MIXED_MIN) return { label: 'Mixed', tone: 'amber' };
  return { label: 'No hire', tone: 'red' };
}
