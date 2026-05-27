import { useNavigate, useParams } from '@tanstack/react-router';
import { ReviewDrawerError } from '@/components/review-drawer/review-drawer-error';

function CompareReviewDrawerError({ error }: { error: Error }) {
  const { challengeId } = useParams({
    from: '/challenges/$challengeId/compare/submissions/$submissionId',
  });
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

export { CompareReviewDrawerError };
