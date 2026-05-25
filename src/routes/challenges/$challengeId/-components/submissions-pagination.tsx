import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function SubmissionsPagination({
  rangeStart,
  rangeEnd,
  total,
  totalPages,
  limit,
  pageSizeOptions,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  onLimitChange,
}: {
  rangeStart: number;
  rangeEnd: number;
  total: number;
  totalPages: number;
  limit: number;
  pageSizeOptions: readonly number[];
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onLimitChange: (limit: number) => void;
}) {
  if (total <= Math.min(...pageSizeOptions)) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
      <span className="text-sm text-fg-subtle">
        Showing {rangeStart}–{rangeEnd} of {total}
      </span>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-fg-subtle">
          <span>Rows per page</span>
          <Select
            value={limit}
            onValueChange={(value) => onLimitChange(value as number)}
          >
            <SelectTrigger size="sm" aria-label="Rows per page">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {totalPages > 1 && (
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
        )}
      </div>
    </div>
  );
}
