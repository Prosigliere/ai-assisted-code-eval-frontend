import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { CreateChallengeForm } from '../-components/create-challenge-form';
import { createChallengeFormOptions } from '../-components/create-challenge-form-options';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

function renderForm() {
  const onClose = vi.fn();
  const onCreated = vi.fn();
  function Harness() {
    const form = useForm(createChallengeFormOptions);
    return (
      <CreateChallengeForm
        form={form}
        onClose={onClose}
        onCreated={onCreated}
      />
    );
  }
  render(<Harness />, { wrapper: createWrapper() });
  return { onClose, onCreated };
}

describe('CreateChallengeForm', () => {
  it('shows validation errors for empty submit', async () => {
    const user = userEvent.setup();
    const { onClose, onCreated } = renderForm();

    const submitButton = screen.getByRole('button', { name: /create/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    });

    expect(onClose).not.toHaveBeenCalled();
    expect(onCreated).not.toHaveBeenCalled();
  });

  it('shows validation error for invalid URL', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByPlaceholderText(/senior frontend/i), 'Test');
    await user.type(
      screen.getByPlaceholderText(/github\.com\/org\/challenge/i),
      'not-a-url',
    );

    const submitButton = screen.getByRole('button', { name: /create/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/must be a valid url/i)).toBeInTheDocument();
    });
  });

  it('submits valid form and calls onCreated', async () => {
    const user = userEvent.setup();
    const { onCreated } = renderForm();

    await user.type(
      screen.getByPlaceholderText(/senior frontend/i),
      'New Challenge',
    );
    await user.type(
      screen.getByPlaceholderText(/describe the challenge/i),
      'A new challenge',
    );
    await user.type(
      screen.getByPlaceholderText(/frontend, backend, data/i),
      'Backend',
    );
    await user.type(
      screen.getByPlaceholderText(/github\.com\/org\/challenge/i),
      'https://github.com/test/repo',
    );

    const submitButton = screen.getByRole('button', { name: /create/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(onCreated).toHaveBeenCalled();
    });
  });
});
