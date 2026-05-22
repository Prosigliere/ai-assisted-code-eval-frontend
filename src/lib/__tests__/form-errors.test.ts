import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';
import { getErrorMessage, handleFormError } from '@/lib/form-errors';
import { ApiError } from '@/api/custom-fetch';

vi.mock('sonner', () => ({
  toast: { error: vi.fn() },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

function makeForm<T extends Record<string, unknown>>(values: T) {
  const setError = vi.fn();
  const form = {
    setError,
    getValues: () => values,
  } as unknown as UseFormReturn<T>;
  return { form, setError };
}

describe('getErrorMessage', () => {
  it('returns the error message', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
  });

  it('falls back for non-errors', () => {
    expect(getErrorMessage(null)).toBe(
      'Something went wrong. Please try again.',
    );
    expect(getErrorMessage('nope', 'custom')).toBe('custom');
  });
});

describe('handleFormError', () => {
  it('maps a matched field inline and does not toast when all parts match', () => {
    const { form, setError } = makeForm({
      candidateName: '',
      submissionRepo: '',
    });
    const err = new ApiError('submissionRepo must be a URL address', 400, null);

    handleFormError(err, { form, toastPrefix: 'Failed to add candidate' });

    expect(setError).toHaveBeenCalledWith('submissionRepo', {
      type: 'server',
      message: 'Submission repo must be a URL address',
    });
    expect(toast.error).not.toHaveBeenCalled();
  });

  it('splits a joined message, mapping known fields and toasting the rest', () => {
    const { form, setError } = makeForm({
      candidateName: '',
      submissionRepo: '',
    });
    const err = new ApiError(
      'candidateName should not be empty. internal database failure',
      400,
      null,
    );

    handleFormError(err, { form, toastPrefix: 'Failed to add candidate' });

    expect(setError).toHaveBeenCalledWith('candidateName', {
      type: 'server',
      message: 'Candidate name should not be empty',
    });
    expect(toast.error).toHaveBeenCalledWith(
      'Failed to add candidate: internal database failure',
    );
  });

  it("rewrites the message with the field's rendered label", () => {
    document.body.innerHTML = `
      <label for="x1">Submission repository</label>
      <input id="x1" name="submissionRepo" />
    `;
    const { form, setError } = makeForm({ submissionRepo: '' });

    handleFormError(
      new ApiError('submissionRepo must be a URL address', 400, null),
      { form },
    );

    expect(setError).toHaveBeenCalledWith('submissionRepo', {
      type: 'server',
      message: 'Submission repository must be a URL address',
    });
    document.body.innerHTML = '';
  });

  it('toasts the full message when nothing matches a field', () => {
    const { form, setError } = makeForm({ name: '' });

    handleFormError(new Error('server exploded'), { form });

    expect(setError).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith('server exploded');
  });

  it('falls back to a generic message for non-error throwables', () => {
    const { form } = makeForm({ name: '' });

    handleFormError(null, { form });

    expect(toast.error).toHaveBeenCalledWith(
      'Something went wrong. Please try again.',
    );
  });

  it('skips empty segments from a trailing period', () => {
    const { form, setError } = makeForm({ candidateName: '' });

    handleFormError(
      new ApiError('candidateName should not be empty. ', 400, null),
      { form },
    );

    expect(setError).toHaveBeenCalledWith('candidateName', {
      type: 'server',
      message: 'Candidate name should not be empty',
    });
    expect(toast.error).not.toHaveBeenCalled();
  });

  it('only maps a repeated field once', () => {
    const { form, setError } = makeForm({ submissionRepo: '' });

    handleFormError(
      new ApiError(
        'submissionRepo must be a URL address. submissionRepo is invalid',
        400,
        null,
      ),
      { form },
    );

    expect(setError).toHaveBeenCalledTimes(1);
    expect(toast.error).not.toHaveBeenCalled();
  });
});
