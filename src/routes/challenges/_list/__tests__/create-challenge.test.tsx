import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CreateChallengeForm } from '../-components/create-challenge-form';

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

describe('CreateChallengeForm', () => {
  it('shows validation errors for empty submit', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CreateChallengeForm onClose={onClose} />, {
      wrapper: createWrapper(),
    });

    const submitButton = screen.getByRole('button', { name: /create/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('shows validation error for invalid URL', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CreateChallengeForm onClose={onClose} />, {
      wrapper: createWrapper(),
    });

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

  it('submits valid form and calls onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CreateChallengeForm onClose={onClose} />, {
      wrapper: createWrapper(),
    });

    await user.type(
      screen.getByPlaceholderText(/senior frontend/i),
      'New Challenge',
    );
    await user.type(
      screen.getByPlaceholderText(/github\.com\/org\/challenge/i),
      'https://github.com/test/repo',
    );

    const submitButton = screen.getByRole('button', { name: /create/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });
  });
});
