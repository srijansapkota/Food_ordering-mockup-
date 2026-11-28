export type ItemStatus = 'pending' | 'approved' | 'delivered' | 'cancelled';

export type OrderItem = {
  menuItemId: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
  status: ItemStatus;
};

export type Order = {
  orderId: string;
  createdAt: string;
  items: OrderItem[];
};

export type AdminOrder = Order & {
  consumer: { name: string | null; address: string | null; phoneno: string | null };
};