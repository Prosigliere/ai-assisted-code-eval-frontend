import { Badge } from '@/components/ui/badge';
import type { ScoreTone } from '@/lib/scoreTone';
import type { Verdict } from '@/lib/verdict';
import { cn } from '@/lib/utils';

const toneVariant: Record<
  ScoreTone,
  'score-green' | 'score-amber' | 'score-red' | 'score-gray'
> = {
  green: 'score-green',
  amber: 'score-amber',
  red: 'score-red',
  gray: 'score-gray',
};

export function VerdictPill({
  verdict,
  className,
}: {
  verdict: Verdict;
  className?: string;
}) {
  return (
    <Badge
      variant={toneVariant[verdict.tone]}
      className={cn('w-fit', className)}
    >
      {verdict.label}
    </Badge>
  );
}
