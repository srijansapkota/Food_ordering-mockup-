import { useQuery } from '@tanstack/react-query';
import { Profile } from '@/common/types/types.userState';
import { apiClient } from './client';

export const useMyProfile = () =>
  useQuery({
    queryKey: ['my-profile'],
    queryFn: async () => (await apiClient.get<Profile>('/users/me')).data,
  });