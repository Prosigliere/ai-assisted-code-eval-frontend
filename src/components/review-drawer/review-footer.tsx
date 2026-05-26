import type { SubmissionDetailDto } from '@/api/generated';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';
import { ExportPdfButton } from './export-pdf-button';

interface ReviewFooterProps {
  submission: SubmissionDetailDto | undefined;
  onRerun: () => void;
  isRerunning: boolean;
}

export function ReviewFooter({
  submission,
  onRerun,
  isRerunning,
}: ReviewFooterProps) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-border-soft bg-row-hover px-5 py-4 sm:flex-row sm:justify-end sm:px-8">
      <Button
        variant="secondary"
        onClick={onRerun}
        disabled={isRerunning}
        className="h-10 w-full gap-2 rounded-md px-4 text-base font-semibold sm:w-auto"
      >
        <Icon
          name="refresh"
          className={cn('size-3.5', isRerunning && 'animate-spin')}
        />
        Re-run review
      </Button>
      <ExportPdfButton submission={submission} />
    </div>
  );
}
