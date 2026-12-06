import { getErrorMessage } from '@/common/api/getErrorMessage';
import { unregisterPushToken } from '@/common/api/pushRegistration';
import useAuthStore from '@/common/storage/useAuthStore';
import useNotificationPreferenceStore from '@/common/storage/useNotificationPreferenceStore';
import { showToast } from '@/common/ui/Toast';
import { useState } from 'react';

export const useNotificationPreference = () => {
  const userId = useAuthStore((state) => state.user?.userId);
  const isDisabled = useNotificationPreferenceStore(
    (state) => userId !== undefined && state.disabledUserIds.includes(userId),
  );
  const disableFor = useNotificationPreferenceStore((state) => state.disableFor);
  const enableFor = useNotificationPreferenceStore((state) => state.enableFor);
  const [isUpdating, setIsUpdating] = useState(false);

  const turnOn = () => {
    if (!userId) return;
    enableFor(userId);
  };

  const turnOff = async () => {
    if (!userId) return;
    setIsUpdating(true);
    try {
      await unregisterPushToken();
      disableFor(userId);
    } catch (error) {
      showToast(getErrorMessage(error, 'Could not turn notifications off. Please try again.'));
    } finally {
      setIsUpdating(false);
    }
  };

  return { isEnabled: !isDisabled, isUpdating, turnOn, turnOff };
};
