import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getListUsersQueryKey,
  useUpdateUserRole,
  UserRole,
  type UserDto,
} from '@/api/generated';
import { roleLabel } from '@/lib/roles';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function UserRoleSelect({
  user,
  disabled,
}: {
  user: UserDto;
  disabled: boolean;
}) {
  const queryClient = useQueryClient();
  const mutation = useUpdateUserRole();
  const displayName = user.name ?? user.email;

  function handleChange(roleId: UserRole) {
    if (roleId === user.roleId) return;
    mutation.mutate(
      { userId: user.id, data: { roleId } },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getListUsersQueryKey(),
          });
          toast.success(`${displayName} is now ${roleLabel(roleId)}`);
        },
        onError: () => {
          toast.error('Failed to update role');
        },
      },
    );
  }

  return (
    <Select
      value={user.roleId}
      onValueChange={(value) => handleChange(value as UserRole)}
      disabled={disabled || mutation.isPending}
    >
      <SelectTrigger
        size="sm"
        className="w-32"
        aria-label={`Role for ${displayName}`}
      >
        <SelectValue>{(value) => roleLabel(value as UserRole)}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={UserRole.Admin}>Admin</SelectItem>
        <SelectItem value={UserRole.Member}>Member</SelectItem>
      </SelectContent>
    </Select>
  );
}
