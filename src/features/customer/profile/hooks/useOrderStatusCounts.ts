import { useMyOrders } from '@/common/api/useMyOrders';
import { ItemStatus } from '@/common/types/types.order';

export const useOrderStatusCounts = () => {
  const { data: orders = [] } = useMyOrders();
  const items = orders.flatMap((order) => order.items);

  const count = (...statuses: ItemStatus[]) =>
    items.filter((item) => statuses.includes(item.status)).length;

  return {
    delivered: count('delivered'),
    pending: count('pending', 'approved'),
    cancelled: count('cancelled'),
  };
};