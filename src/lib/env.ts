export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

/** Default timeout for a single API request, in milliseconds. */
export const REQUEST_TIMEOUT_MS = 30_000;

export const GOOGLE_CLIENT_ID = (() => {
  const value = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
  if (!value) {
    throw new Error(
      'VITE_GOOGLE_CLIENT_ID is not set. See .env.example and set it in your .env file.',
    );
  }
  return value;
})();
