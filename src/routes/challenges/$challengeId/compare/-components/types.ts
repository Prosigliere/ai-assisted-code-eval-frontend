import type { RubricScoresDto } from '@/api/generated';
import { RUBRIC_LABELS } from '@/lib/rubric';

export interface CompareCandidate {
  id: string;
  name: string;
  avatarUrl: string | null;
  /** Overall score on the API's 0–100 scale, or null when unscored. */
  score: number | null;
  /** Saturated hue used for this candidate across the chart, swatches and bars. */
  color: string;
  summary: string;
  scores: RubricScoresDto;
}

export const RUBRIC_KEYS = Object.keys(
  RUBRIC_LABELS,
) as (keyof RubricScoresDto)[];

export type RubricView = 'heatmap' | 'bars';
