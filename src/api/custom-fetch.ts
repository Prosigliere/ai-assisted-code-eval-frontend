const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

export const customFetch = async <T>(
  url: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;
    throw Object.assign(
      new Error(body?.message ?? `Request failed: ${response.status}`),
      { status: response.status, body },
    );
  }

  const data: unknown = await response.json();

  return { data, status: response.status, headers: response.headers } as T;
};

export default customFetch;
