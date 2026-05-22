import { ScoreBandThreshold } from '@/api/generated';

export type ScoreTone = 'green' | 'amber' | 'red' | 'gray';

export const SCORE_STRONG_MIN = ScoreBandThreshold.STRONG / 10;
export const SCORE_MID_MIN = ScoreBandThreshold.MID / 10;

export function scoreTone(
  value: number | null | undefined,
  scale: 10 | 100 = 10,
): ScoreTone {
  if (value == null) return 'gray';
  const normalized = scale === 100 ? value / 10 : value;
  if (normalized >= SCORE_STRONG_MIN) return 'green';
  if (normalized >= SCORE_MID_MIN) return 'amber';
  return 'red';
}
