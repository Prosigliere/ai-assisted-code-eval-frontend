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

function useCompareData() {
  const { challengeId } = useParams({
    from: '/challenges/$challengeId/compare',
  });
  const { ids } = useSearch({ from: '/challenges/$challengeId/compare' });

  const { data } = useGetChallenge(challengeId);
  const challenge = data!.data;

  const submissionResults = useQueries({
    queries: ids.map((id) => getGetSubmissionQueryOptions(id)),
  });

  useDocumentTitle(`Compare · ${challenge.name}`);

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

  return { challengeId, challenge, candidates };
}

export { useCompareData };
