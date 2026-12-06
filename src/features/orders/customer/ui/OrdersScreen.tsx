import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMyOrders } from "@/common/api/useMyOrders";
import { Order } from "@/common/types/types.order";
import { calculateTotal, formatPrice } from "@/common/ui/price";
import { showToast } from "@/common/ui/Toast";
import { OrderListHeader } from "@/features/orders/customer/ui/OrderListHeader";
import { CustomerOrderItemRow } from "@/features/orders/customer/ui/CustomerOrderItemRow";

const HIGHLIGHT_DURATION_MILLISECONDS = 3000;

const payableItems = (order: Order) => order.items.filter((item) => item.status !== "cancelled");

export default function OrdersScreen() {
  const { data: orders = [], isError, isRefetching, refetch } = useMyOrders();
  const { orderId: requestedOrderId } = useLocalSearchParams<{ orderId?: string }>();
  const [highlightedOrderId, setHighlightedOrderId] = useState<string | null>(null);
  const listRef = useRef<FlatList<Order>>(null);

  useEffect(() => {
    if (isError) showToast("Failed to load orders");
  }, [isError]);

  useEffect(() => {
    if (!requestedOrderId) return;
    const index = orders.findIndex((order) => order.orderId === requestedOrderId);
    if (index === -1) return;
    listRef.current?.scrollToIndex({ index, animated: true });
    setHighlightedOrderId(requestedOrderId);
    router.setParams({ orderId: undefined });
  }, [requestedOrderId, orders]);

  useEffect(() => {
    if (!highlightedOrderId) return;
    const timer = setTimeout(() => setHighlightedOrderId(null), HIGHLIGHT_DURATION_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [highlightedOrderId]);

  return (
    <SafeAreaView className="flex-1">
      <FlatList
        ref={listRef}
        className="flex-1"
        ListHeaderComponent={<OrderListHeader />}
        data={orders}
        keyExtractor={(order) => order.orderId}
        renderItem={({ item: order }) => (
          <View
            className={`mx-5 mb-4 p-4 rounded-2xl border border-[#895100] ${
              order.orderId === highlightedOrderId ? "bg-amber-100" : "bg-gray-50"
            }`}
          >
            {order.items.map((line) => (
              <CustomerOrderItemRow key={line.menuItemId} item={line} />
            ))}
            <View className="flex-row justify-between pt-3 border-t border-gray-200">
              <Text className="text-sm font-bold text-gray-900">Total</Text>
              <Text className="text-sm font-bold text-[#895100]">
                {formatPrice(calculateTotal(payableItems(order)))}
              </Text>
            </View>
          </View>
        )}
        onScrollToIndexFailed={({ index, averageItemLength }) =>
          listRef.current?.scrollToOffset({ offset: index * averageItemLength, animated: true })
        }
        contentContainerStyle={{ paddingBottom: 16 }}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </SafeAreaView>
  );
}
