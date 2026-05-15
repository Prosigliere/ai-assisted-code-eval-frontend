import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type ScoreTone = 'green' | 'amber' | 'red' | 'gray';

const toneVariantMap: Record<
  ScoreTone,
  'score-green' | 'score-amber' | 'score-red' | 'score-gray'
> = {
  green: 'score-green',
  amber: 'score-amber',
  red: 'score-red',
  gray: 'score-gray',
};

function getTone(
  value: number | null | undefined,
  scale: 10 | 100 = 10,
): ScoreTone {
  if (value == null) return 'gray';
  const normalized = scale === 100 ? value / 10 : value;
  if (normalized >= 8.0) return 'green';
  if (normalized >= 6.5) return 'amber';
  return 'red';
}

function ScorePill({
  value,
  scale = 10,
  className,
}: {
  value: number | null | undefined;
  scale?: 10 | 100;
  className?: string;
}) {
  const tone = getTone(value, scale);
  const label =
    value == null ? '—' : scale === 100 ? String(value) : value.toFixed(1);
  const srLabel =
    value == null
      ? 'No score yet'
      : `Score ${(scale === 100 ? value / 10 : value).toFixed(1)} out of 10`;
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

export { ScorePill, getTone };
export type { ScoreTone };
