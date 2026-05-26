import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { getGetSubmissionQueryOptions } from '@/api/generated';
import { ReviewDrawer } from '@/components/review-drawer';
import { ReviewDrawerError } from '@/components/review-drawer/review-drawer-error';

function DetailReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();

  const navigateAway = () => {
    void navigate({
      to: '/challenges/$challengeId',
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

function DetailReviewDrawerError({ error }: { error: Error }) {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  const navigateAway = () => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: (prev) => prev,
    });
  };

  return <ReviewDrawerError error={error} onNavigateAway={navigateAway} />;
}

export const Route = createFileRoute(
  '/challenges/$challengeId/_detail/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: DetailReviewDrawer,
  errorComponent: ({ error }) => <DetailReviewDrawerError error={error} />,
});
