import { useQueryClient } from '@tanstack/react-query';
import useAuthStore from '@/common/storage/useAuthStore';
import useItemsStore from '@/common/storage/useItemsStore';
import { postLogout } from './postLogout';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const resetItems = useItemsStore((state) => state.resetItems);

  return async () => {
    try {
      await postLogout();
    } catch (error) {
      console.warn('Logout request failed', error);
    } finally {
      queryClient.clear();
      resetItems();
      clearSession();
    }
  };
};
