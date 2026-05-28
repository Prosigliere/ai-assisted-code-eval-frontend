import { Badge } from '@/components/ui/badge';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { pillStatusLabels, type PillStatus } from '@/lib/submission-status';
import { cn } from '@/lib/utils';

const statusVariantMap: Record<
  PillStatus,
  'status-complete' | 'status-progress' | 'status-pending' | 'status-failed'
> = {
  complete: 'status-complete',
  'in-progress': 'status-progress',
  pending: 'status-pending',
  failed: 'status-failed',
};

function StatusPill({
  status,
  className,
}: {
  status: PillStatus;
  className?: string;
}) {
  return (
    <Badge
      variant={statusVariantMap[status]}
      className={cn('gap-1.5', className)}
    >
      {status === 'in-progress' || status === 'pending' ? (
        <MiniSpinner />
      ) : (
        <span className="inline-block size-1.5 rounded-full bg-current" />
      )}
      {pillStatusLabels[status]}
    </Badge>
  );
}

export { StatusPill };
