import './submissions-grid.css';
import { useNavigate } from '@tanstack/react-router';
import { keepPreviousData } from '@tanstack/react-query';
import {
  SubmissionStatus,
  useListChallengeSubmissions,
  type SubmissionSortBy,
} from '@/api/generated';
import { pollWhileListPending } from '@/lib/poll-while-pending';
import { Button } from '@/components/ui/button';
import { SubmissionsListHeader } from './submissions-list-header';
import { SubmissionItem } from './submission-item';
import { SubmissionsPagination } from './submissions-pagination';
import { SubmissionsFilterBar } from './submissions-filter-bar';
import { SelectionBar } from './selection-bar';
import { useSelected, useSelectionActions } from './selection-store';
import {
  PAGE_SIZE_OPTIONS,
  toListParams,
  type SubmissionsSearch,
} from './submissions-search';

export function SubmissionsList({
  challengeId,
  search,
}: {
  challengeId: string;
  search: SubmissionsSearch;
}) {
  const navigate = useNavigate();
  const result = useListChallengeSubmissions(
    challengeId,
    toListParams(search),
    {
      query: {
        placeholderData: keepPreviousData,
        refetchInterval: (query) => {
          return pollWhileListPending(query.state.data?.data.items);
        },
      },
    },
  );

  const paginated = result.data?.data;
  const submissions = paginated?.items ?? [];
  const total = paginated?.total ?? 0;

  const selected = useSelected(challengeId);
  const { setMany } = useSelectionActions();
  const selectableOnPage = submissions.filter(
    (sub) => sub.status === SubmissionStatus.complete,
  );
  const allSelected =
    selectableOnPage.length > 0 &&
    selectableOnPage.every((sub) => selected.has(sub.id));
  const someSelected = selectableOnPage.some((sub) => selected.has(sub.id));

  function toggleAll() {
    setMany(challengeId, selectableOnPage, !allSelected);
  }

  const { sortBy, sortOrder, limit, offset } = search;
  const totalPages = Math.ceil(total / limit);
  const rangeStart = total === 0 ? 0 : offset + 1;
  const rangeEnd = Math.min(offset + limit, total);

  const filtersActive =
    search.search !== '' || search.status !== '' || search.score !== '';
  const hasSubmissions = filtersActive || total > 0;

  function go(next: SubmissionsSearch, replace = false) {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: next,
      replace,
    });
  }

  function handleSort(column: SubmissionSortBy) {
    const nextOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    go({ ...search, sortBy: column, sortOrder: nextOrder, offset: 0 });
  }

  function clearFilters() {
    go({ ...search, search: '', status: '', score: '', offset: 0 }, true);
  }

  const emptyClass =
    'rounded-lg border border-border-soft bg-card py-12 text-center text-sm text-fg-subtle shadow-card md:rounded-none md:border-0 md:shadow-none';

  return (
    <div className="flex flex-col gap-4">
      {hasSubmissions && (
        <SubmissionsFilterBar
          search={search.search}
          score={search.score}
          filtersActive={filtersActive}
          onSearchChange={(value) =>
            go({ ...search, search: value, offset: 0 }, true)
          }
          onScoreChange={(value) =>
            go({ ...search, score: value, offset: 0 }, true)
          }
          onClear={clearFilters}
        />
      )}

      <div className="md:overflow-hidden md:rounded-lg md:border md:border-border md:bg-card md:shadow-card">
        <SubmissionsListHeader
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          allSelected={allSelected}
          someSelected={someSelected}
          hasSelectable={selectableOnPage.length > 0}
          onToggleAll={toggleAll}
        />

        {submissions.length > 0 && (
          <ul className="flex flex-col gap-3 md:block md:gap-0">
            {submissions.map((sub) => (
              <SubmissionItem
                key={sub.id}
                submission={sub}
                challengeId={challengeId}
              />
            ))}
          </ul>
        )}

        {!hasSubmissions && (
          <div className={emptyClass}>No submissions yet</div>
        )}

        {hasSubmissions && submissions.length === 0 && (
          <div className={emptyClass}>
            No submissions match these filters.{' '}
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={clearFilters}
              className="px-0"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>

      <SubmissionsPagination
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        totalPages={totalPages}
        total={total}
        limit={limit}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        canGoPrevious={offset > 0}
        canGoNext={offset + limit < total}
        onPrevious={() =>
          go({ ...search, offset: Math.max(0, offset - limit) })
        }
        onNext={() => go({ ...search, offset: offset + limit })}
        onLimitChange={(nextLimit) =>
          go({ ...search, limit: nextLimit, offset: 0 }, true)
        }
      />

      <SelectionBar challengeId={challengeId} />
    </div>
  );
}
