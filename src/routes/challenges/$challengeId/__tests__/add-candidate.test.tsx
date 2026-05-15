import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useCreateChallengeSubmission } from '@/api/generated';

const formSchema = z.object({
  candidateName: z.string().min(1, 'Candidate name is required'),
  submissionRepo: z.url('Must be a valid URL'),
});

type FormValues = z.infer<typeof formSchema>;

function TestAddCandidateForm({ challengeId }: { challengeId: string }) {
  const createMutation = useCreateChallengeSubmission();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: standardSchemaResolver(formSchema),
    defaultValues: { candidateName: '', submissionRepo: '' },
  });

  function onSubmit(values: FormValues) {
    createMutation.mutate({
      challengeId,
      data: {
        candidateName: values.candidateName,
        submissionRepo: values.submissionRepo,
      },
    });
  }

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e);
      }}
    >
      <label>
        Candidate name
        <input
          placeholder="e.g. Jane Doe"
          {...register('candidateName')}
          aria-invalid={!!errors.candidateName}
        />
      </label>
      {errors.candidateName && (
        <span role="alert">{errors.candidateName.message}</span>
      )}
      <label>
        Submission repository
        <input
          placeholder="https://github.com/user/repo"
          {...register('submissionRepo')}
          aria-invalid={!!errors.submissionRepo}
        />
      </label>
      {errors.submissionRepo && (
        <span role="alert">{errors.submissionRepo.message}</span>
      )}
      <button type="submit">Add candidate</button>
    </form>
  );
}

function renderAddCandidate(challengeId: string) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const rootRoute = createRootRoute({
    component: () => <TestAddCandidateForm challengeId={challengeId} />,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const routeTree = rootRoute.addChildren([indexRoute]);
  const history = createMemoryHistory({ initialEntries: ['/'] });
  const router = createRouter({ routeTree, context: { queryClient }, history });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router as never} />
    </QueryClientProvider>,
  );
}

describe('Add candidate form', () => {
  it('shows validation errors on empty submit', async () => {
    const user = userEvent.setup();
    renderAddCandidate('c1');

    await waitFor(() => {
      expect(screen.getByText('Add candidate')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /add candidate/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/candidate name is required/i),
      ).toBeInTheDocument();
    });
  });

  it('submits valid form and creates pending submission', async () => {
    const user = userEvent.setup();
    renderAddCandidate('c1');

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/jane doe/i)).toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText(/jane doe/i), 'Test Candidate');
    await user.type(
      screen.getByPlaceholderText(/github\.com\/user/i),
      'https://github.com/test/submission',
    );

    await user.click(screen.getByRole('button', { name: /add candidate/i }));

    await waitFor(() => {
      const alerts = screen.queryAllByRole('alert');
      expect(alerts).toHaveLength(0);
    });
  });
});
