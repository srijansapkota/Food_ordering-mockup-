import { zustandStorage } from '@/common/storage/storage';
import { NotificationPreferenceState } from '@/common/types/types.notification';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const useNotificationPreferenceStore = create<NotificationPreferenceState>()(
  persist(
    (set) => ({
      disabledUserIds: [],
      disableFor: (userId) =>
        set((state) =>
          state.disabledUserIds.includes(userId)
            ? state
            : { disabledUserIds: [...state.disabledUserIds, userId] },
        ),
      enableFor: (userId) =>
        set((state) => ({
          disabledUserIds: state.disabledUserIds.filter((id) => id !== userId),
        })),
    }),
    {
      name: 'notification-preference',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

export default useNotificationPreferenceStore;
