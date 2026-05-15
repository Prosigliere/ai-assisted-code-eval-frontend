import type { ReactNode } from 'react';
import type { SubmissionSortBy } from '@/api/generated';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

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
}: SortState & { column: SubmissionSortBy; children: ReactNode }) {
  const active = sortBy === column;
  return (
    <button
      type="button"
      onClick={() => onSort(column)}
      className="-mx-1 inline-flex items-center gap-1 rounded px-1 select-none hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
      <span aria-hidden="true" className="text-fg-faint">
        {active ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
      </span>
    </button>
  );
}

export function SubmissionsTableHeader({
  sortBy,
  sortOrder,
  onSort,
}: SortState) {
  function ariaSort(
    column: SubmissionSortBy,
  ): 'ascending' | 'descending' | 'none' {
    if (sortBy !== column) return 'none';
    return sortOrder === 'asc' ? 'ascending' : 'descending';
  }

  const sort = { sortBy, sortOrder, onSort };

  return (
    <TableHeader>
      <TableRow>
        <TableHead aria-sort={ariaSort('candidateName')}>
          <SortButton column="candidateName" {...sort}>
            Candidate
          </SortButton>
        </TableHead>
        <TableHead className="hidden md:table-cell">Submission repo</TableHead>
        <TableHead aria-sort={ariaSort('score')}>
          <SortButton column="score" {...sort}>
            Score
          </SortButton>
        </TableHead>
        <TableHead aria-sort={ariaSort('status')}>
          <SortButton column="status" {...sort}>
            Status
          </SortButton>
        </TableHead>
        <TableHead
          className="hidden lg:table-cell"
          aria-sort={ariaSort('createdAt')}
        >
          <SortButton column="createdAt" {...sort}>
            Submitted
          </SortButton>
        </TableHead>
        <TableHead className="hidden sm:table-cell">
          <span className="sr-only">Review</span>
        </TableHead>
        <TableHead>
          <span className="sr-only">Row actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
