import type { RubricScoresDto } from '@/api/generated';
import { scoreTone } from '@/lib/scoreTone';

export const RUBRIC_LABELS: Record<keyof RubricScoresDto, string> = {
  codeQuality: 'Code Quality',
  architecture: 'Architecture',
  testingAndCoverage: 'Testing & Coverage',
  readability: 'Readability',
  problemSolving: 'Problem Solving',
};

export const BAR_FILL: Record<'green' | 'amber' | 'red', string> = {
  green: 'bg-score-green-solid',
  amber: 'bg-score-amber-solid',
  red: 'bg-score-red-solid',
};

export function rubricTone(value: number): 'green' | 'amber' | 'red' {
  const tone = scoreTone(value, 100);
  return tone === 'gray' ? 'red' : tone;
}

export function scoreToneColor(value: number | null): string {
  const map: Record<string, string> = {
    green: 'text-score-green-fg',
    amber: 'text-score-amber-fg',
    red: 'text-score-red-fg',
    gray: 'text-fg-subtle',
  };
  return map[scoreTone(value, 100)] ?? 'text-fg-subtle';
}
