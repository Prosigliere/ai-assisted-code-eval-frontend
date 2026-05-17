import { Badge } from '@/components/ui/badge';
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
  className,
}: {
  value: number | null | undefined;
  scale?: 10 | 100;
  className?: string;
}) {
  const tone = scoreTone(value, scale);
  // Display on the 0–10 scale so the visible label matches the a11y label.
  const normalized = value == null ? null : scale === 100 ? value / 10 : value;
  const label = normalized == null ? '—' : normalized.toFixed(1);
  const srLabel =
    normalized == null
      ? 'No score yet'
      : `Score ${normalized.toFixed(1)} out of 10`;
  return (
    <Badge
      variant={toneVariantMap[tone]}
      className={cn('tabular-nums', className)}
    >
      <span className="sr-only">{srLabel}</span>
      <span aria-hidden="true">{label}</span>
    </Badge>
  );
}

export { ScorePill };
