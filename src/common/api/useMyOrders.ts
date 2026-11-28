import { useQuery } from '@tanstack/react-query';
import { Order } from '@/common/types/types.order';
import { apiClient } from './client';

export const useMyOrders = () =>
  useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => (await apiClient.get<Order[]>('/orders/me')).data,
  });