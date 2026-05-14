import type { UserDto } from '../../api/generated';
import { db, nextId } from '../data/seed';
import { createCrudHandlers } from './factory';

export const userHandlers = createCrudHandlers<UserDto>({
  basePath: '/users',
  db: () => db.users,
  resourceName: 'User',
  onCreate: (body) => {
    const now = new Date().toISOString();
    const user: UserDto = {
      id: nextId('u'),
      email: String(body.email),
      username: String(body.username),
      roleId: Number(body.roleId ?? 1),
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(user);
    return user;
  },
});
