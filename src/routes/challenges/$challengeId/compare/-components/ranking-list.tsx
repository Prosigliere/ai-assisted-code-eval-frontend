import { RankingRow } from './ranking-row';
import type { CompareCandidate } from './types';

export function RankingList({
  candidates,
  challengeId,
}: {
  candidates: CompareCandidate[];
  challengeId: string;
}) {
  const showWinner = candidates.length > 1 && candidates[0].score != null;
  return (
    <section className="flex flex-col gap-2.5 md:hidden">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
        Ranking
      </h2>
      <ul className="flex flex-col gap-2">
        {candidates.map((c, idx) => (
          <li key={c.id}>
            <RankingRow
              candidate={c}
              rank={idx + 1}
              isWinner={idx === 0 && showWinner}
              challengeId={challengeId}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
