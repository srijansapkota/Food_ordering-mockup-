import { PushPermissionDeniedError, registerPushToken } from '@/common/api/pushRegistration';
import useAuthStore from '@/common/storage/useAuthStore';
import useNotificationPreferenceStore from '@/common/storage/useNotificationPreferenceStore';
import { showToast } from '@/common/ui/Toast';
import { useEffect } from 'react';

const PERMISSION_DENIED_MESSAGE = 'Allow notifications in your phone settings to get order updates';

export function usePushTokenRegistration() {
  const userId = useAuthStore((state) => state.user?.userId);
  const isDisabled = useNotificationPreferenceStore(
    (state) => userId !== undefined && state.disabledUserIds.includes(userId),
  );
  const disableFor = useNotificationPreferenceStore((state) => state.disableFor);

  useEffect(() => {
    if (!userId || isDisabled) return;
    registerPushToken().catch((error) => {
      if (error instanceof PushPermissionDeniedError) {
        disableFor(userId);
        showToast(PERMISSION_DENIED_MESSAGE);
        return;
      }
      console.warn('Push registration failed', error);
    });
  }, [userId, isDisabled, disableFor]);
}
