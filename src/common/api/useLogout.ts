import { useQueryClient } from '@tanstack/react-query';
import useAuthStore from '@/common/storage/useAuthStore';
import useItemsStore from '@/common/storage/useItemsStore';
import { apiClient } from './client';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const resetItems = useItemsStore((state) => state.resetItems);

  return async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      
    }
    queryClient.clear();
    resetItems();
    clearSession();
  };
};