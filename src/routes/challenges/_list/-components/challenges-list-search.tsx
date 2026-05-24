import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';

const SEARCH_DEBOUNCE_MS = 250;

export function ChallengesListSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    if (value !== draft) setDraft(value);
  }

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    },
    [],
  );

  function handleInput(next: string) {
    setDraft(next);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onChange(next), SEARCH_DEBOUNCE_MS);
  }

  function clear() {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setDraft('');
    onChange('');
  }

  return (
    <div className="relative w-full md:max-w-sm">
      <Icon
        name="search"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-fg-faint"
      />
      <Input
        type="text"
        value={draft}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="Search challenges"
        aria-label="Search challenges"
        className="bg-card pl-9 md:h-9"
      />
      {draft && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={clear}
          aria-label="Clear search"
          className="absolute top-1/2 right-1 -translate-y-1/2 text-fg-subtle"
        >
          <Icon name="x" />
        </Button>
      )}
    </div>
  );
}
