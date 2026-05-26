import { Badge } from '@/components/ui/badge';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { scoreTone, type ScoreTone } from '@/lib/scoreTone';
import { cn } from '@/lib/utils';

const toneVariantMap: Record<
  ScoreTone,
  'score-green' | 'score-amber' | 'score-red' | 'score-gray'
> = {
  green: 'score-green',
  amber: 'score-amber',
  red: 'score-red',
  gray: 'score-gray',
};

function ScorePill({
  value,
  scale = 10,
  loading = false,
  className,
}: {
  value: number | null | undefined;
  scale?: 10 | 100;
  loading?: boolean;
  className?: string;
}) {
  const normalized = value == null ? null : scale === 100 ? value / 10 : value;
  const showSpinner = loading && normalized == null;
  const tone = showSpinner ? 'amber' : scoreTone(value, scale);
  const label = normalized == null ? '—' : normalized.toFixed(1);
  const srLabel = showSpinner
    ? 'Score pending'
    : normalized == null
      ? 'No score yet'
      : `Score ${normalized.toFixed(1)} out of 10`;
  return (
    <Badge
      variant={toneVariantMap[tone]}
      className={cn('tabular-nums', className)}
    >
      <span className="sr-only">{srLabel}</span>
      {showSpinner ? (
        <MiniSpinner className="size-2.5 border-[1.5px]" />
      ) : (
        <span aria-hidden="true">{label}</span>
      )}
    </Badge>
  );
}

export { ScorePill };
