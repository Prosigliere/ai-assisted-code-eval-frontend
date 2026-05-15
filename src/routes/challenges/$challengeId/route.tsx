import { createFileRoute, Outlet } from '@tanstack/react-router';
import {
  getGetChallengeQueryOptions,
  getListChallengeSubmissionsQueryOptions,
} from '@/api/generated';

function ChallengeDetailPage() {
  return (
    <div>
      <h1>Challenge Detail</h1>
      <Outlet />
    </div>
  );
}

export const Route = createFileRoute('/challenges/$challengeId')({
  loader: ({ context, params }) =>
    Promise.all([
      context.queryClient.ensureQueryData(
        getGetChallengeQueryOptions(params.challengeId),
      ),
      context.queryClient.ensureQueryData(
        getListChallengeSubmissionsQueryOptions(params.challengeId),
      ),
    ]),
  component: ChallengeDetailPage,
});
