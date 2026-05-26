import type { SubmissionSortBy } from '@/api/generated';
import { Checkbox } from '@/components/ui/checkbox';

type SortOrder = 'asc' | 'desc';

interface SortState {
  sortBy: SubmissionSortBy;
  sortOrder: SortOrder;
  onSort: (column: SubmissionSortBy) => void;
}

function SortButton({
  column,
  children,
  sortBy,
  sortOrder,
  onSort,
}: SortState & { column: SubmissionSortBy; children: string }) {
  const active = sortBy === column;
  const ariaLabel = active
    ? `${children}, sorted ${sortOrder === 'asc' ? 'ascending' : 'descending'}`
    : `Sort by ${children}`;
  return (
    <button
      type="button"
      onClick={() => onSort(column)}
      aria-label={ariaLabel}
      className="-mx-1 inline-flex items-center gap-1 rounded px-1 select-none hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
      <span aria-hidden="true" className="text-fg-faint">
        {active ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
      </span>
    </button>
  );
}

export function SubmissionsListHeader({
  sortBy,
  sortOrder,
  onSort,
  allSelected,
  someSelected,
  hasSelectable,
  onToggleAll,
}: SortState & {
  allSelected: boolean;
  someSelected: boolean;
  hasSelectable: boolean;
  onToggleAll: () => void;
}) {
  const sort = { sortBy, sortOrder, onSort };
  return (
    <div className="submission-headrow hidden border-b border-border bg-table-head px-5 py-3 text-left text-xs font-medium text-fg-subtle md:grid">
      <div className="submission-cell-select flex items-center">
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected && !allSelected}
          disabled={!hasSelectable}
          onCheckedChange={onToggleAll}
          aria-label={allSelected ? 'Deselect all' : 'Select all reviewed'}
        />
      </div>
      <div className="submission-cell-cand">
        <SortButton column="candidateName" {...sort}>
          Candidate
        </SortButton>
      </div>
      <div className="submission-cell-repo">Submission repo</div>
      <div className="submission-cell-score">
        <SortButton column="score" {...sort}>
          Score
        </SortButton>
      </div>
      <div className="submission-cell-status">
        <SortButton column="status" {...sort}>
          Status
        </SortButton>
      </div>
      <div className="submission-cell-date hidden lg:block">
        <SortButton column="createdAt" {...sort}>
          Submitted
        </SortButton>
      </div>
      <div className="submission-cell-review">
        <span className="sr-only">Review</span>
      </div>
      <div className="submission-cell-menu">
        <span className="sr-only">Row actions</span>
      </div>
    </div>
  );
}
