import { http, HttpResponse } from 'msw';
import { UserRole, type UserDto } from '../../api/generated';
import { apiUrl } from '../config';
import { db } from '../data/seed';
import { createCrudHandlers } from './factory';

// The mock /auth/me resolves the current user to the first seeded user, so the
// role endpoint mirrors the backend's "can't change your own role" rule.
const currentUserId = () => db.users[0]?.id;

export const userHandlers = [
  ...createCrudHandlers<UserDto>({
    basePath: '/users',
    db: () => db.users,
    resourceName: 'User',
  }),

  http.patch(apiUrl('/users/:userId/role'), async ({ params, request }) => {
    const id = String(params.userId);

    if (id === currentUserId()) {
      return HttpResponse.json(
        {
          statusCode: 400,
          message: 'You cannot change your own role',
          error: 'Bad Request',
        },
        { status: 400 },
      );
    }

    const user = db.users.find((u) => u.id === id);
    if (!user) {
      return HttpResponse.json(
        { statusCode: 404, message: 'User not found', error: 'Not Found' },
        { status: 404 },
      );
    }

    const body = (await request.json()) as { roleId: UserRole };
    user.roleId = body.roleId;
    return HttpResponse.json(user);
  }),
];
