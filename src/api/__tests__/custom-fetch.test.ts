import { describe, it, expect, vi, afterEach } from 'vitest';
import { customFetch, ApiError } from '@/api/custom-fetch';

function mockResponse(status: number, body: unknown) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
    headers: new Headers(),
  } as Response;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('customFetch error handling', () => {
  it('flattens NestJS array validation messages into one string', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      mockResponse(400, {
        message: ['submissionRepo must be a URL address'],
        error: 'Bad Request',
        statusCode: 400,
      }),
    );

    await expect(customFetch('/submissions')).rejects.toMatchObject({
      message: 'submissionRepo must be a URL address',
      status: 400,
    });
  });

  it('joins multiple validation messages', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      mockResponse(400, {
        message: [
          'candidateName should not be empty',
          'submissionRepo must be a URL address',
        ],
      }),
    );

    await expect(customFetch('/submissions')).rejects.toThrow(
      'candidateName should not be empty. submissionRepo must be a URL address',
    );
  });

  it('passes through a plain string message', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      mockResponse(404, { message: 'Challenge not found' }),
    );

    const err = await customFetch('/x').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect((err as ApiError).message).toBe('Challenge not found');
  });

  it('falls back to a status message when none is provided', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse(500, {}));

    await expect(customFetch('/x')).rejects.toThrow('Request failed: 500');
  });
});
