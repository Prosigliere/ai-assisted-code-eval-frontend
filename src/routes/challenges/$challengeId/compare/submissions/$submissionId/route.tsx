import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { getGetSubmissionQueryOptions } from '@/api/generated';
import { ReviewDrawer } from '@/components/review-drawer';
import { ReviewDrawerError } from '@/components/review-drawer/review-drawer-error';

function CompareReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();

  const navigateAway = () => {
    void navigate({
      to: '/challenges/$challengeId/compare',
      params: { challengeId },
      search: (prev) => prev,
    });
  };

  return (
    <ReviewDrawer
      challengeId={challengeId}
      submissionId={submissionId}
      onNavigateAway={navigateAway}
    />
  );
}

function CompareReviewDrawerError({ error }: { error: Error }) {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  const navigateAway = () => {
    void navigate({
      to: '/challenges/$challengeId/compare',
      params: { challengeId },
      search: (prev) => prev,
    });
  };

  return <ReviewDrawerError error={error} onNavigateAway={navigateAway} />;
}

export const Route = createFileRoute(
  '/challenges/$challengeId/compare/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: CompareReviewDrawer,
  errorComponent: ({ error }) => <CompareReviewDrawerError error={error} />,
});
