import { getMenuImageUrl } from '@/common/api/cloudinary';
import { ItemStatus, OrderItem } from '@/common/types/types.order';
import { formatPrice } from '@/common/ui/price';
import { Image, Text, View } from 'react-native';

const STATUS_STYLES: Record<ItemStatus, { bg: string; text: string; label: string }> = {
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pending' },
  approved: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Approved' },
  delivered: { bg: 'bg-green-100', text: 'text-green-700', label: 'Delivered' },
  cancelled: { bg: 'bg-red-100', text: 'text-red-700', label: 'Cancelled' },
};

export function CustomerOrderItemRow({ item }: { item: OrderItem }) {
  const statusStyle = STATUS_STYLES[item.status];

  return (
    <View className="flex-row items-center py-4">
      <View className="w-14 h-14 bg-orange-50 rounded-xl items-center justify-center overflow-hidden">
        <Image
          source={{ uri: getMenuImageUrl(item.image) }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <View className="flex-1 ml-3">
        <Text className="text-sm font-bold text-gray-900">{item.title}</Text>
        <Text className="text-xs text-gray-500 mt-0.5 font-bold">Qty {item.quantity}</Text>
      </View>
      <View className={`self-start mt-1 px-2 py-0.5 rounded-full ${statusStyle.bg}`}>
        <Text className={`text-[11px] font-semibold ${statusStyle.text}`}>{statusStyle.label}</Text>
      </View>
      <Text className="text-sm font-bold text-[#895100] ml-2">{formatPrice(item.price)}</Text>
    </View>
  );
}
