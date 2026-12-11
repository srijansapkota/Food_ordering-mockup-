import { ItemStatus } from '@/common/types/types.order';

export type StatusChange = { orderId: string; menuId: number; status: ItemStatus };
