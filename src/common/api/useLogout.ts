import { useQueryClient } from '@tanstack/react-query';
import useAuthStore from '@/common/storage/useAuthStore';
import useItemsStore from '@/common/storage/useItemsStore';
import { apiClient } from './client';
import { removePushToken } from './pushToken';

async function runIgnoringErrors(request: () => Promise<unknown>) {
  try {
    await request();
  } catch {}
}

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  const resetItems = useItemsStore((state) => state.resetItems);

  return async () => {
    await runIgnoringErrors(removePushToken);
    await runIgnoringErrors(() => apiClient.post('/auth/logout'));
    queryClient.clear();
    resetItems();
    clearSession();
  };
};