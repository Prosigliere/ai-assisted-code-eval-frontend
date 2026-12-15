import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

function scoreBandClass(score: number): string {
  if (score >= 85) return 'bg-heat-green/18 text-heat-green-fg';
  if (score >= 75) return 'bg-heat-green/10 text-heat-green-fg';
  if (score >= 65) return 'bg-heat-amber/14 text-heat-amber-fg';
  if (score >= 55) return 'bg-heat-amber/8 text-heat-amber-fg';
  return 'bg-heat-red/12 text-heat-red-fg';
}

export function HeatmapCell({
  candidateName,
  criterionLabel,
  score,
  isWinner,
}: {
  candidateName: string;
  criterionLabel: string;
  score: number;
  isWinner: boolean;
}) {
  return (
    <div
      title={`${candidateName} · ${criterionLabel}: ${score}%`}
      className={cn(
        'relative flex h-11 items-center justify-center gap-1 rounded-sm text-md font-bold tabular-nums transition-transform duration-150 ease-out hover:z-10 hover:scale-105 motion-reduce:transition-none dark:text-fg max-md:h-9.5 max-md:text-sm',
        scoreBandClass(score),
        isWinner && 'shadow-[inset_0_0_0_1.5px_currentColor]',
      )}
    >
      <span>{score}</span>
      {isWinner && (
        <Icon
          name="check"
          aria-label="Best in this criterion"
          className="size-3.5 shrink-0"
        />
      )}
    </div>
  );
}
