import { User } from "lucide-react-native";
import { Text, View } from "react-native";
import { AdminOrder } from "@/common/types/types.order";
import OrderItemRow from "./OrderItemRow";

export default function OrderCard({
  order,
  updatingKey,
  onApprove,
  onDeliver,
  onCancel,
}: {
  order: AdminOrder;
  updatingKey: string | null;
  onApprove: (menuId: number) => void;
  onDeliver: (menuId: number) => void;
  onCancel: (menuId: number) => void;
}) {
  return (
    <View className="mx-5 mb-5 p-4 bg-gray-50 rounded-2xl border border-[#895100] shadow-lg">
      <View className="flex-row items-center gap-3 mb-4 shadow-lg">
        <View className="w-10 h-10 rounded-full bg-amber-50 items-center justify-center">
          <User color="#895100" size={20} strokeWidth={1.5} />
        </View>
        <View>
          <Text className="text-sm font-bold text-gray-900">{order.consumer.name ?? 'Unknown'}</Text>
          <Text className="text-xs text-gray-500">{order.consumer.address ?? 'No address on file'}</Text>
        </View>
      </View>
      {order.items.map((item) => (
        <OrderItemRow
          key={item.menuItemId}
          item={item}
          orderId={order.orderId}
          updatingKey={updatingKey}
          onApprove={() => onApprove(item.menuItemId)}
          onDeliver={() => onDeliver(item.menuItemId)}
          onCancel={() => onCancel(item.menuItemId)}
        />
      ))}
    </View>
  );
}
