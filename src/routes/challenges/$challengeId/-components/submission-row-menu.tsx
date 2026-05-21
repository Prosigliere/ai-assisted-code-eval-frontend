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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function SubmissionRowMenu({
  submission,
  challengeId,
}: {
  submission: SubmissionDto;
  challengeId: string;
}) {
  const queryClient = useQueryClient();
  const reEvaluateMutation = useReEvaluateSubmission();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Actions for ${submission.candidateName}`}
          />
        }
      >
        <Icon name="dots" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto">
        <DropdownMenuItem
          onClick={() => {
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
          }}
        >
          <Icon name="refresh" className="size-4" />
          Re-run review
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            void navigator.clipboard.writeText(submission.submissionRepo);
            toast.success('Repo URL copied to clipboard');
          }}
        >
          <Icon name="copy" className="size-4" />
          Copy repo URL
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          render={
            <Link
              to="/challenges/$challengeId/submissions/$submissionId/remove"
              params={{ challengeId, submissionId: submission.id }}
            />
          }
        >
          <Icon name="trash" className="size-4" />
          Remove candidate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
