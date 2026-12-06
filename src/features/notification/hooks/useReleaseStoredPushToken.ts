import { postLogout } from '@/common/api/postLogout';
import { readStoredPushToken } from '@/common/storage/pushTokenStorage';
import useAuthStore from '@/common/storage/useAuthStore';
import { useEffect } from 'react';

export function useReleaseStoredPushToken() {
  const isLoggedIn = useAuthStore((state) => state.user !== null);

  useEffect(() => {
    if (isLoggedIn) return;
    if (!readStoredPushToken()) return;
    postLogout().catch((error) => console.warn('Releasing push token failed', error));
  }, [isLoggedIn]);
}
