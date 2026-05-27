import {
  createFileRoute,
  Outlet,
  stripSearchParams,
  useNavigate,
} from '@tanstack/react-router';
import { z } from 'zod';
import {
  getListChallengesQueryOptions,
  useListChallenges,
} from '@/api/generated';
import { PageAction } from '@/components/ui/page-action';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { ChallengesListContent } from './-components/challenges-list-content';
import { ChallengesListSearch } from './-components/challenges-list-search';
import { ChallengesListSkeleton } from './-components/challenges-list-skeleton';

const SEARCH_DEFAULTS = { q: '' };

const challengesListSearchSchema = z.object({
  q: z.string().optional().default(SEARCH_DEFAULTS.q),
});

function ChallengesListPage() {
  useDocumentTitle('Code Challenges');
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const { data: result, isLoading, isError, error } = useListChallenges();
  const challenges = result?.data;

  const query = q.trim().toLowerCase();
  const visible =
    query && challenges
      ? challenges.filter(
          (c) =>
            c.name.toLowerCase().includes(query) ||
            c.description.toLowerCase().includes(query),
        )
      : challenges;

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h1 className="text-display font-semibold tracking-tight text-fg md:text-2xl">
              Code Challenges
            </h1>
            <p className="text-sm text-fg-subtle">
              Manage technical challenges and review candidate submissions.
            </p>
          </div>
          <PageAction
            to="/challenges/new"
            icon="plus"
            label="Create challenge"
          />
        </div>

        <ChallengesListSearch
          value={q}
          onChange={(value) =>
            void navigate({
              to: '/challenges',
              search: { q: value },
              replace: true,
            })
          }
        />

        <ChallengesListContent
          challenges={visible}
          isLoading={isLoading}
          isError={isError}
          error={error as Error | null}
          query={query}
        />
      </div>

      <Outlet />
    </>
  );
}

export const Route = createFileRoute('/challenges/_list')({
  validateSearch: challengesListSearchSchema,
  search: { middlewares: [stripSearchParams(SEARCH_DEFAULTS)] },
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getListChallengesQueryOptions()),
  component: ChallengesListPage,
  pendingComponent: ChallengesListSkeleton,
});
