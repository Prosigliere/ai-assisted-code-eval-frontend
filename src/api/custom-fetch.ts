const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export const customFetch = async <T>(
  url: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data = await response.json();

  return { data, status: response.status, headers: response.headers } as T;
};

export default customFetch;
