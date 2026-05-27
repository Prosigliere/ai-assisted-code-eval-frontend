import { useListUsers, type UserDto } from '@/api/generated';
import { useCurrentUser } from '@/lib/useCurrentUser';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

interface UserRow {
  user: UserDto;
  displayName: string;
  isSelf: boolean;
}

function useUsersPageData() {
  const { data } = useListUsers();
  const { user: currentUser } = useCurrentUser();

  useDocumentTitle('Manage users');

  const rows: UserRow[] = (data?.data ?? []).map((user) => ({
    user,
    displayName: user.name ?? user.email,
    isSelf: user.id === currentUser?.id,
  }));

  return { rows };
}

export { useUsersPageData };
export type { UserRow };
