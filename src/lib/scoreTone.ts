import type { ScoreTone } from '@/components/ui/score-pill';

export function scoreTone(
  value: number | null | undefined,
  scale: 10 | 100 = 10,
): ScoreTone {
  if (value == null) return 'gray';
  const normalized = scale === 100 ? value / 10 : value;
  if (normalized >= 8.0) return 'green';
  if (normalized >= 6.5) return 'amber';
  return 'red';
}
