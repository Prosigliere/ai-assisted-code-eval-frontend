import { Link } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getListChallengeSubmissionsQueryKey,
  getGetSubmissionQueryKey,
  useReEvaluateSubmission,
  type SubmissionDto,
} from '@/api/generated';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import {
  ResponsiveMenu,
  type ResponsiveMenuItem,
} from '@/components/ui/responsive-menu';

export function SubmissionRowMenu({
  submission,
  challengeId,
}: {
  submission: SubmissionDto;
  challengeId: string;
}) {
  const queryClient = useQueryClient();
  const reEvaluateMutation = useReEvaluateSubmission();

  const items: ResponsiveMenuItem[] = [
    {
      key: 'rerun',
      label: 'Re-run review',
      icon: 'refresh',
      onClick: () => {
        reEvaluateMutation.mutate(
          { submissionId: submission.id },
          {
            onSuccess: () => {
              void queryClient.invalidateQueries({
                queryKey: getListChallengeSubmissionsQueryKey(challengeId),
              });
              void queryClient.invalidateQueries({
                queryKey: getGetSubmissionQueryKey(submission.id),
              });
              toast.success('Re-running review…');
            },
            onError: () => {
              toast.error('Failed to re-run review');
            },
          },
        );
      },
    },
    {
      key: 'delete',
      label: 'Delete candidate',
      icon: 'trash',
      variant: 'destructive',
      separatorBefore: true,
      render: (
        <Link
          to="/challenges/$challengeId/submissions/$submissionId/delete"
          params={{ challengeId, submissionId: submission.id }}
        />
      ),
    },
  ];

  return (
    <ResponsiveMenu
      title={submission.candidateName}
      trigger={
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={`Actions for ${submission.candidateName}`}
        >
          <Icon name="dots" className="size-4" />
        </Button>
      }
      items={items}
    />
  );
}
