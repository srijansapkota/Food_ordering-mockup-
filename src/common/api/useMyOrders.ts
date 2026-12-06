import { useQuery } from '@tanstack/react-query';
import { ItemStatus, Order } from '@/common/types/types.order';
import { apiClient } from './client';
import { MY_ORDERS_QUERY_KEY } from './queryKeys';

const OPEN_ORDERS_POLL_INTERVAL_MILLISECONDS = 15_000;
const OPEN_ITEM_STATUSES: ItemStatus[] = ['pending', 'approved'];

const hasOpenItems = (orders: Order[] | undefined) =>
  orders?.some((order) => order.items.some((item) => OPEN_ITEM_STATUSES.includes(item.status))) ??
  false;

export const useMyOrders = () =>
  useQuery({
    queryKey: MY_ORDERS_QUERY_KEY,
    queryFn: async () => (await apiClient.get<Order[]>('/orders/me')).data,
    refetchInterval: (query) =>
      hasOpenItems(query.state.data) ? OPEN_ORDERS_POLL_INTERVAL_MILLISECONDS : false,
  });
