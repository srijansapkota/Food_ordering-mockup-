import { useQueryClient } from '@tanstack/react-query';
import useAuthStore from '@/common/storage/useAuthStore';
import { User } from '@/common/types/types.userState';

export function useStartSession() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return (user: User) => {
    queryClient.clear();
    setUser(user);
  };
}
