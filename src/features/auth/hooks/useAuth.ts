import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/common/api/client';
import { User } from '@/common/types/types.userState';
import { useStartSession } from './useStartSession';

type Credentials = { email: string; password: string };

export function useLogin() {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: async (credentials: Credentials) => {
      const response = await apiClient.post<User>('/auth/login', credentials);
      return response.data;
    },
    onSuccess: startSession,
  });
}

export function useSignup() {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: async (credentials: Credentials) => {
      const response = await apiClient.post<User>('/auth/signup', credentials);
      return response.data;
    },
    onSuccess: startSession,
  });
}
