import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

interface ReviewFooterProps {
  onRerun: () => void;
  onExportPdf: () => void;
  isRerunning: boolean;
}

export function ReviewFooter({
  onRerun,
  onExportPdf,
  isRerunning,
}: ReviewFooterProps) {
  return (
    <div className="flex justify-end gap-2.5 border-t border-border-soft bg-row-hover px-8 py-4">
      <Button
        variant="secondary"
        onClick={onRerun}
        disabled={isRerunning}
        className="h-10 gap-2 rounded-md px-4 text-base font-semibold"
      >
        <Icon
          name="refresh"
          className={cn('size-3.5', isRerunning && 'animate-spin')}
        />
        Re-run review
      </Button>
      <Button
        variant="primary"
        onClick={onExportPdf}
        className="h-10 gap-2 rounded-md px-4 text-base font-semibold"
      >
        <Icon name="download" className="size-3.5" />
        Export PDF report
      </Button>
    </div>
  );
}
