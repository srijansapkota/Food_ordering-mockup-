import { zustandStorage } from '@/common/storage/storage';
import { AuthState } from '@/common/types/types.userState';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearSession: () => set({ user: null }),
    }),
    {
      name: 'session',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

export default useAuthStore;