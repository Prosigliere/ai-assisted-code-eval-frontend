import { useGetCurrentUser } from '@/api/generated';
import { useAuth } from '@/lib/useAuth';

/**
 * Resolves the signed-in user from `/auth/me`. The query only runs while a
 * token is present so the login screen never fires an unauthenticated request.
 */
export function useCurrentUser() {
  const { token } = useAuth();

  const query = useGetCurrentUser({
    query: {
      enabled: !!token,
      staleTime: 5 * 60 * 1000,
    },
  });

  const user = query.data?.data ?? null;

  return {
    user,
    isLoading: query.isLoading,
  };
}
