import { type UserDto } from '../../api/generated';
import { db } from '../data/seed';
import { createCrudHandlers } from './factory';

export const userHandlers = createCrudHandlers<UserDto>({
  basePath: '/users',
  db: () => db.users,
  resourceName: 'User',
});
