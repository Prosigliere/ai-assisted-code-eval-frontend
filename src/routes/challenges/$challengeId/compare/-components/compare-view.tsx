import { Link } from '@tanstack/react-router';
import { Icon } from '@/components/ui/icon';
import { CompareHero } from './compare-hero';
import { CompareSummaries } from './compare-summaries';
import { RankingList } from './ranking-list';
import { RubricBreakdown } from './rubric-breakdown';
import { RUBRIC_KEYS, type CompareCandidate } from './types';

export function CompareView({
  challengeId,
  challengeName,
  candidates,
}: {
  challengeId: string;
  challengeName: string;
  candidates: CompareCandidate[];
}) {
  const ranked = [...candidates].sort(
    (a, b) => (b.score ?? -1) - (a.score ?? -1),
  );

  const overallWinnerId =
    ranked.length > 0 && ranked[0].score != null ? ranked[0].id : null;

  const winnerPerCriterion: Record<string, string | null> = {};
  for (const key of RUBRIC_KEYS) {
    let bestId: string | null = null;
    let best = -1;
    for (const c of ranked) {
      if (c.scores[key] > best) {
        best = c.scores[key];
        bestId = c.id;
      }
    }
    winnerPerCriterion[key] = bestId;
  }

  return (
    <div className="flex flex-col gap-8 pb-16">
      <div className="flex flex-col gap-4">
        <Link
          to="/challenges/$challengeId"
          params={{ challengeId }}
          className="inline-flex items-center gap-1.5 self-start text-sm text-fg-subtle hover:text-fg"
        >
          <Icon name="arrow-left" className="size-3.5" />
          Back to {challengeName}
        </Link>

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl md:text-display font-bold tracking-tight text-fg">
            <span>Comparing {ranked.length} candidates</span>
          </h1>
          <p className="text-base text-fg-subtle">
            <span className="md:hidden">{challengeName}</span>
            <span className="hidden md:inline">
              {challengeName} · overlay rubric scores, then drill into any
              review.
            </span>
          </p>
        </div>
      </div>

      <CompareHero candidates={ranked} overallWinnerId={overallWinnerId} />
      <RankingList candidates={ranked} challengeId={challengeId} />
      <CompareSummaries candidates={ranked} challengeId={challengeId} />
      <RubricBreakdown
        candidates={ranked}
        winnerPerCriterion={winnerPerCriterion}
      />
    </div>
  );
}
