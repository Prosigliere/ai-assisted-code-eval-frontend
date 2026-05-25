import { useEffect, useRef, useState } from 'react';
import { type SubmissionScoreFilter } from '@/api/generated';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { SCORE_BANDS } from '@/lib/score-bands';
import { type ScoreTone } from '@/lib/scoreTone';
import { cn } from '@/lib/utils';

type ScoreValue = '' | SubmissionScoreFilter;

const ALL = 'all';

const SEARCH_DEBOUNCE_MS = 300;

const TONE_DOT: Record<ScoreTone, string> = {
  green: 'bg-score-green-fg',
  amber: 'bg-score-amber-fg',
  red: 'bg-score-red-fg',
  gray: 'bg-score-gray-fg',
};

export function SubmissionsFilterBar({
  search,
  score,
  filtersActive,
  onSearchChange,
  onScoreChange,
  onClear,
}: {
  search: string;
  score: ScoreValue;
  filtersActive: boolean;
  onSearchChange: (value: string) => void;
  onScoreChange: (value: ScoreValue) => void;
  onClear: () => void;
}) {
  const [draft, setDraft] = useState(search);
  const [seenSearch, setSeenSearch] = useState(search);
  if (search !== seenSearch) {
    setSeenSearch(search);
    if (search !== draft) setDraft(search);
  }

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  function handleSearchInput(value: string) {
    setDraft(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(
      () => onSearchChange(value),
      SEARCH_DEBOUNCE_MS,
    );
  }

  function clearSearchField() {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setDraft('');
    onSearchChange('');
  }

  function handleClear() {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setDraft('');
    onClear();
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:rounded-lg sm:border sm:border-border sm:bg-card sm:p-3 sm:shadow-card">
      <div className="relative w-full sm:w-64">
        <Icon
          name="search"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-faint"
        />
        <Input
          type="text"
          value={draft}
          onChange={(e) => handleSearchInput(e.target.value)}
          placeholder="Search by name or repo…"
          aria-label="Search submissions by name or repo"
          className="h-8 border-transparent sm:bg-subtle-bg bg-black/5 pl-8 text-sm focus-visible:bg-card"
        />
        {draft && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={clearSearchField}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 -translate-y-1/2 text-fg-subtle"
          >
            <Icon name="x" />
          </Button>
        )}
      </div>

      <ToggleGroup
        variant="segmented"
        size="sm"
        spacing={1}
        value={[score || ALL]}
        onValueChange={(value: string[]) => {
          const next = value[0] ?? ALL;
          onScoreChange(next === ALL ? '' : (next as SubmissionScoreFilter));
        }}
        aria-label="Filter by score"
        className="w-full flex-nowrap overflow-x-auto rounded-lg bg-subtle-bg p-1 no-scrollbar sm:w-fit sm:flex-wrap sm:overflow-visible"
      >
        <ToggleGroupItem value={ALL}>All</ToggleGroupItem>
        {SCORE_BANDS.map((band) => (
          <ToggleGroupItem key={band.value} value={band.value}>
            <span
              aria-hidden="true"
              className={cn(
                'inline-block size-1.5 rounded-full',
                TONE_DOT[band.tone],
              )}
            />
            {band.label}
            {band.range && (
              <span className="ml-1 hidden text-fg-subtle tabular-nums sm:inline">
                {band.range}
              </span>
            )}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {filtersActive && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleClear}
          className="self-start sm:ml-auto sm:self-auto"
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
