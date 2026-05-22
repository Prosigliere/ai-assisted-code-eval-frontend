import { Button } from '@/components/ui/button';

export function SubmissionsPagination({
  rangeStart,
  rangeEnd,
  total,
  totalPages,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
}: {
  rangeStart: number;
  rangeEnd: number;
  total: number;
  totalPages: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
      <span className="text-sm text-fg-subtle">
        Showing {rangeStart}–{rangeEnd} of {total}
      </span>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!canGoPrevious}
          onClick={onPrevious}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!canGoNext}
          onClick={onNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
