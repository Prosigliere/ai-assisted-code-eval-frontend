import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { EditChallengeForm } from '../-components/edit-challenge-form';
import {
  challengeFormOptions,
  type ChallengeFormValues,
} from '../../../-components/challenge-form';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

function renderForm() {
  const onSaved = vi.fn();
  function Harness() {
    const form = useForm<ChallengeFormValues>(
      challengeFormOptions({
        name: 'Existing Challenge',
        description: 'desc',
        specialty: 'Backend',
        codeRepository: 'https://github.com/org/challenge-repo',
        referenceRepository: '',
      }),
    );
    return (
      <>
        <span data-testid="dirty">{String(form.formState.isDirty)}</span>
        <EditChallengeForm
          form={form}
          challengeId="c1"
          hasGuideline={false}
          onClose={vi.fn()}
          onSaved={onSaved}
        />
      </>
    );
  }
  render(<Harness />, { wrapper: createWrapper() });
  return { onSaved };
}

describe('EditChallengeForm', () => {
  it('saves changes and resets the form so the unsaved-changes guard stays quiet', async () => {
    const user = userEvent.setup();
    const { onSaved } = renderForm();

    const nameInput = screen.getByPlaceholderText(/senior frontend/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Renamed Challenge');

    expect(screen.getByTestId('dirty')).toHaveTextContent('true');

    await user.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(onSaved).toHaveBeenCalled();
    });
    // After a successful save the form is reset, so closing the dialog won't
    // trigger the "Discard changes?" prompt.
    expect(screen.getByTestId('dirty')).toHaveTextContent('false');
  });
});
