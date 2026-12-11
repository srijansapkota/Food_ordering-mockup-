import { useEffect } from "react";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMyOrders } from "@/common/api/useMyOrders";
import { showToast } from "@/common/ui/Toast";
import { OrderListHeader } from "@/features/customer/orders/ui/OrderListHeader";
import { CustomerOrderItemRow } from "@/features/customer/orders/ui/CustomerOrderItemRow";

export default function OrdersScreen() {
  const { data: orders = [], isError, isRefetching, refetch } = useMyOrders();

  useEffect(() => {
    if (isError) showToast("Failed to load orders");
  }, [isError]);

  return (
    <SafeAreaView className="flex-1">
      <FlatList
        className="flex-1"
        ListHeaderComponent={<OrderListHeader />}
        data={orders}
        keyExtractor={(order) => order.orderId}
        renderItem={({ item: order }) => (
          <View className="mx-5 mb-4 p-4 bg-gray-50 rounded-2xl border border-[#895100]">
            {order.items.map((line, idx) => (
              <CustomerOrderItemRow key={idx} item={line} />
            ))}
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </SafeAreaView>
  );
}