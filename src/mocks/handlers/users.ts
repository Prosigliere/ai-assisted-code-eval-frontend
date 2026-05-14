import type { User } from '../../api/generated';
import { db, nextId } from '../data/seed';
import { createCrudHandlers } from './factory';

export const userHandlers = createCrudHandlers<User>({
  basePath: '/users',
  db: () => db.users,
  resourceName: 'User',
  onCreate: (body) => {
    const user: User = {
      id: nextId('u'),
      email: String(body.email),
      name: String(body.name),
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    return user;
  },
});
