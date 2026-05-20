import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '@/lib/env';
import { getToken, clearToken } from '@/lib/auth';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const customFetch = async <T>(
  url: string,
  init?: RequestInit,
): Promise<T> => {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  // Combine the caller's signal (React Query passes one for cancellation on
  // unmount) with our timeout so either can abort the request.
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeout])
    : timeout;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${url}`, {
      ...init,
      signal,
      headers: {
        // Only declare a JSON body when one is actually sent — avoids
        // unnecessary CORS preflights on GET/poll requests.
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
        ...init?.headers,
      },
    });
  } catch (err) {
    if (timeout.aborted) {
      throw new Error(`Request timed out after ${REQUEST_TIMEOUT_MS}ms`);
    }
    throw err;
  }

  if (!response.ok) {
    // 401 with a token: session expired — drop it and bounce. 401
    // without a token: failed sign-in — let the caller surface it.
    if (response.status === 401 && getToken()) {
      clearToken();
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    const body = (await response.json().catch(() => null)) as {
      message?: string | string[];
    } | null;
    const rawMessage = body?.message;
    const message = Array.isArray(rawMessage)
      ? rawMessage.join('. ')
      : (rawMessage ?? `Request failed: ${response.status}`);
    throw new ApiError(message, response.status, body);
  }

  const data: unknown = await response.json();

  return { data, status: response.status, headers: response.headers } as T;
};

export default customFetch;
