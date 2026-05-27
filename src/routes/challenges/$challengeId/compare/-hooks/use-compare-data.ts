import { useParams, useSearch } from '@tanstack/react-router';
import { useQueries } from '@tanstack/react-query';
import {
  getGetSubmissionQueryOptions,
  useGetChallenge,
  type ReportDto,
  type SubmissionDetailDto,
} from '@/api/generated';
import { getChartColor } from '@/lib/avatar';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import type { CompareCandidate } from '../-components/types';

type WithReport = SubmissionDetailDto & { report: ReportDto };

type CompareState =
  | { status: 'loading'; challengeId: string }
  | { status: 'error'; challengeId: string; reset: () => void }
  | { status: 'not-enough'; challengeId: string; challengeName: string }
  | {
      status: 'ready';
      challengeId: string;
      challengeName: string;
      candidates: CompareCandidate[];
    };

function useCompareData(): CompareState {
  const { challengeId } = useParams({
    from: '/challenges/$challengeId/compare',
  });
  const { ids } = useSearch({ from: '/challenges/$challengeId/compare' });

  const challengeResult = useGetChallenge(challengeId);
  const challenge = challengeResult.data?.data;

  const submissionResults = useQueries({
    queries: ids.map((id) => getGetSubmissionQueryOptions(id)),
  });

  useDocumentTitle(challenge ? `Compare · ${challenge.name}` : 'Compare');

  if (challengeResult.isPending || submissionResults.some((r) => r.isPending)) {
    return { status: 'loading', challengeId };
  }

  if (challengeResult.isError || !challenge) {
    return {
      status: 'error',
      challengeId,
      reset: () => void challengeResult.refetch(),
    };
  }

  const candidates: CompareCandidate[] = submissionResults
    .map((r) => r.data?.data)
    .filter((s): s is WithReport => s != null && s.report != null)
    .map((s) => ({
      id: s.id,
      name: s.candidateName,
      avatarUrl: s.candidateAvatarUrl,
      score: s.score,
      color: getChartColor(s.candidateName),
      summary: s.report.summary,
      scores: s.report.rubricScore,
    }));

  if (candidates.length < 2) {
    return {
      status: 'not-enough',
      challengeId,
      challengeName: challenge.name,
    };
  }

  return {
    status: 'ready',
    challengeId,
    challengeName: challenge.name,
    candidates,
  };
}

export { useCompareData };
export type { CompareState };
