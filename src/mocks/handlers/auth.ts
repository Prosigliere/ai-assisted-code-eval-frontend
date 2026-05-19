import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';

const MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LTEiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIn0.mock';

export const authHandlers = [
  http.post(apiUrl('/auth/login'), async ({ request }) => {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    if (!body.email || !body.password) {
      return HttpResponse.json(
        { statusCode: 400, message: 'email and password are required' },
        { status: 400 },
      );
    }
    return HttpResponse.json({ accessToken: MOCK_TOKEN });
  }),

  http.post(apiUrl('/auth/register'), async ({ request }) => {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      username?: string;
    };
    if (!body.email || !body.password || !body.username) {
      return HttpResponse.json(
        {
          statusCode: 400,
          message: 'email, password and username are required',
        },
        { status: 400 },
      );
    }
    return HttpResponse.json({ accessToken: MOCK_TOKEN }, { status: 201 });
  }),
];
