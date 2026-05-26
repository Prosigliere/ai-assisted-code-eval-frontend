import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  useCreateChallengeSubmission,
  getListChallengeSubmissionsQueryKey,
  getGetChallengeQueryKey,
} from '@/api/generated';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { useRouteModal } from '@/lib/useRouteModal';
import { useUnsavedChangesGuard } from '@/lib/useUnsavedChangesGuard';
import { handleFormError } from '@/lib/form-errors';

const formSchema = z.object({
  candidateName: z.string().min(1, 'Candidate name is required'),
  submissionRepo: z.url('Must be a valid URL'),
});

type FormValues = z.infer<typeof formSchema>;

function AddCandidateDialog() {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const createMutation = useCreateChallengeSubmission();

  const form = useForm<FormValues>({
    resolver: standardSchemaResolver(formSchema),
    defaultValues: {
      candidateName: '',
      submissionRepo: '',
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = form;

  const routeModal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  });

  const modal = useUnsavedChangesGuard({
    modal: routeModal,
    hasUnsavedChanges: () => isDirty,
  });

  function onSubmit(values: FormValues) {
    createMutation.mutate(
      {
        challengeId,
        data: {
          candidateName: values.candidateName,
          submissionRepo: values.submissionRepo,
        },
      },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getListChallengeSubmissionsQueryKey(challengeId),
          });
          void queryClient.invalidateQueries({
            queryKey: getGetChallengeQueryKey(challengeId),
          });
          toast.success('AI review started');
          reset();
          routeModal.close();
        },
        onError: (err) => {
          handleFormError(err, {
            form,
            toastPrefix: 'Failed to add candidate',
          });
        },
      },
    );
  }

  return (
    <Dialog {...modal.rootProps}>
      <DialogContent onDismiss={modal.confirmClose}>
        <DialogHeader>
          <DialogTitle>Add candidate</DialogTitle>
          <DialogDescription>
            Submit a candidate's repository for AI-assisted code review.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e);
          }}
        >
          <DialogBody>
            <Field label="Candidate name" error={errors.candidateName?.message}>
              <Input
                placeholder="e.g. Jane Doe"
                {...register('candidateName')}
                aria-invalid={!!errors.candidateName}
              />
            </Field>
            <Field
              label="Submission repository"
              error={errors.submissionRepo?.message}
            >
              <Input
                placeholder="https://github.com/user/repo"
                {...register('submissionRepo')}
                aria-invalid={!!errors.submissionRepo}
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={modal.close}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || createMutation.isPending}
            >
              {createMutation.isPending && <MiniSpinner />}
              {createMutation.isPending ? 'Adding…' : 'Add candidate'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export const Route = createFileRoute(
  '/challenges/$challengeId/_detail/submissions/new',
)({
  component: AddCandidateDialog,
});
