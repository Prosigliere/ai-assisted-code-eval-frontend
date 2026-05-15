import { createFileRoute } from '@tanstack/react-router';
import { getGetSubmissionQueryOptions } from '@/api/generated';

function ReviewDrawer() {
  return <div>Review Drawer (stub)</div>;
}

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: ReviewDrawer,
});
