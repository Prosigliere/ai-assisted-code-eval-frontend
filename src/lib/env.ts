export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

/** Default timeout for a single API request, in milliseconds. */
export const REQUEST_TIMEOUT_MS = 30_000;
