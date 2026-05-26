import { Badge } from '@/components/ui/badge';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { cn } from '@/lib/utils';

type Status = 'complete' | 'in-progress' | 'pending' | 'failed';

const statusVariantMap: Record<
  Status,
  'status-complete' | 'status-progress' | 'status-pending' | 'status-failed'
> = {
  complete: 'status-complete',
  'in-progress': 'status-progress',
  pending: 'status-pending',
  failed: 'status-failed',
};

const statusLabels: Record<Status, string> = {
  complete: 'Complete',
  'in-progress': 'In progress',
  pending: 'Pending',
  failed: 'Failed',
};

function StatusPill({
  status,
  className,
}: {
  status: Status;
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
      {statusLabels[status]}
    </Badge>
  );
}

export { StatusPill, statusLabels };
export type { Status };
