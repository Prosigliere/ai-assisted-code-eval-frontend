import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';
import { db } from '../data/seed';

const MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LTEiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIn0.mock';

// The real backend rejects via AUTH_ALLOWED_DOMAIN. The mock hardcodes the
// company domain so dev/e2e exercise the rejection UX without a backend.
const ALLOWED_DOMAIN = 'prosigliere.com';

// Decode the payload of a JWT-shaped credential. Returns null when the
// credential isn't JWT-shaped (e.g. the plain 'e2e-mock-credential' string),
// which lets such credentials fall through to the happy path.
function decodeJwtPayload(
  credential: string,
): { email?: string; email_verified?: boolean; hd?: string } | null {
  const parts = credential.split('.');
  if (parts.length !== 3) return null;
  try {
    const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as {
      email?: string;
      email_verified?: boolean;
      hd?: string;
    };
  } catch {
    return null;
  }
}

export const authHandlers = [
  http.post(apiUrl('/auth/google'), async ({ request }) => {
    const body = (await request.json()) as { credential?: string };
    if (!body.credential) {
      return HttpResponse.json(
        { statusCode: 400, message: 'credential is required' },
        { status: 400 },
      );
    }
    // Mirror the backend rejection rules so dev/e2e exercise the same UX.
    const payload = decodeJwtPayload(body.credential);
    if (payload) {
      if (payload.email_verified === false) {
        return HttpResponse.json(
          { statusCode: 401, message: 'Email is not verified' },
          { status: 401 },
        );
      }
      if (payload.hd?.toLowerCase() !== ALLOWED_DOMAIN) {
        return HttpResponse.json(
          {
            statusCode: 401,
            message:
              'Your account is not authorized to access this application',
          },
          { status: 401 },
        );
      }
    }
    return HttpResponse.json({ accessToken: MOCK_TOKEN });
  }),

  http.get(apiUrl('/auth/me'), () => {
    const currentUser = db.users[0];
    if (!currentUser) {
      return HttpResponse.json(
        {
          statusCode: 401,
          message: 'Not authenticated',
          error: 'Unauthorized',
        },
        { status: 401 },
      );
    }
    return HttpResponse.json(currentUser);
  }),
];
