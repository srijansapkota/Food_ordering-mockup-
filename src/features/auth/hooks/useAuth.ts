import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/common/api/client';
import useAuthStore from '@/common/storage/useAuthStore';
import { User } from '@/common/types/types.userState';

type Credentials = { email: string; password: string };


export function useLogin() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (credentials: Credentials) => {
      const response = await apiClient.post<User>('/auth/login', credentials);
      return response.data;
    },
    onSuccess: (user) => {
      queryClient.clear();
      setUser(user);
    },
  });
}

export function useSignup() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (credentials: Credentials) => {
      const response = await apiClient.post<User>('/auth/signup', credentials);
      return response.data;
    },
    onSuccess: (user) => {
      queryClient.clear();
      setUser(user);
    },
  });
}
