import { SubmissionScoreFilter } from '@/api/generated';
import {
  SCORE_MID_MIN,
  SCORE_STRONG_MIN,
  scoreTone,
  type ScoreTone,
} from './scoreTone';

export type ScoreBand = {
  value: SubmissionScoreFilter;
  label: string;
  range: string;
  tone: ScoreTone;
};

export const SCORE_BANDS: ScoreBand[] = [
  {
    value: SubmissionScoreFilter.strong,
    label: 'Strong',
    range: `${SCORE_STRONG_MIN.toFixed(1)}+`,
    tone: scoreTone(SCORE_STRONG_MIN),
  },
  {
    value: SubmissionScoreFilter.mid,
    label: 'Mid',
    range: `${SCORE_MID_MIN.toFixed(1)}–${(SCORE_STRONG_MIN - 0.1).toFixed(1)}`,
    tone: scoreTone(SCORE_MID_MIN),
  },
  {
    value: SubmissionScoreFilter.weak,
    label: 'Weak',
    range: `< ${SCORE_MID_MIN.toFixed(1)}`,
    tone: scoreTone(SCORE_MID_MIN - 0.1),
  },
  {
    value: SubmissionScoreFilter.unscored,
    label: 'Unscored',
    range: '',
    tone: scoreTone(null),
  },
];
