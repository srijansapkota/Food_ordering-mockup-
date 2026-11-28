import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { apiClient } from '@/common/api/client';
import { getErrorMessage } from '@/common/api/getErrorMessage';
import { AdminOrder, ItemStatus } from '@/common/types/types.order';
import { showToast } from '@/common/ui/Toast';

type StatusChange = { orderId: string; menuId: number; status: ItemStatus };

const isLive = (order: AdminOrder) =>
  order.items.some((item) => item.status === 'pending' || item.status === 'approved');

export default function useAdminOrders() {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const ordersQuery = useQuery({
    queryKey: ['all-orders'],
    queryFn: async () => (await apiClient.get<AdminOrder[]>('/orders')).data,
    refetchInterval: 15_000, 
  });

  const statusMutation = useMutation({
    mutationFn: ({ orderId, menuId, status }: StatusChange) =>
      apiClient.patch(`/orders/${orderId}/items/${menuId}`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['all-orders'] }),
    onError: (error) => showToast(getErrorMessage(error, 'Failed to update order. Please try again.')),
  });

  useEffect(() => {
    if (ordersQuery.isError) showToast('Failed to load orders');
  }, [ordersQuery.isError]);

  const refresh = async () => {
    setIsRefreshing(true);
    await ordersQuery.refetch();
    setIsRefreshing(false);
  };

  const orders = ordersQuery.data ?? [];
  const changing = statusMutation.variables;
  const updatingKey =
    statusMutation.isPending && changing ? `${changing.orderId}:${changing.menuId}` : null;

  const changeStatus = (orderId: string, menuId: number, status: ItemStatus) =>
    statusMutation.mutate({ orderId, menuId, status });

  return {
    liveOrders: orders.filter(isLive),
    pastOrders: orders.filter((order) => !isLive(order)),
    loading: ordersQuery.isPending,
    isRefreshing,
    refresh,
    updatingKey,
    approveItem: (orderId: string, menuId: number) => changeStatus(orderId, menuId, 'approved'),
    markDelivered: (orderId: string, menuId: number) => changeStatus(orderId, menuId, 'delivered'),
    cancelItem: (orderId: string, menuId: number) => changeStatus(orderId, menuId, 'cancelled'),
  };
}