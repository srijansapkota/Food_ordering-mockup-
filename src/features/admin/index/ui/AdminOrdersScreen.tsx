import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogOut } from "lucide-react-native";
import { useLogout } from "@/common/api/useLogout";
import useAdminOrders from "@/features/admin/shared/hooks/useAdminOrders";
import OrderCard from "@/features/admin/shared/ui/OrderCard";

export default function AdminOrdersScreen() {
  const {
    liveOrders,
    loading,
    isRefreshing,
    refresh,
    updatingKey,
    approveItem,
    markDelivered,
    cancelItem,
  } = useAdminOrders();
  const logout = useLogout();

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#895100" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-5 pt-4 pb-2 gap-3">
        <Image
          source={require("@/assets/images/Icon.webp")}
          className="w-10 h-10 rounded-xl"
          resizeMode="cover"
        />
        <Text className="text-2xl font-bold text-[#895100] tracking-tight">
          Food Ordering(Mockup)
        </Text>
      </View>
      <View className="flex-row items-center justify-between px-5 pt-4 pb-2 mb-4 ">
        <Text className="text-2xl font-bold text-[#895100] tracking-tight">
          Orders
        </Text>
        <View>
          <Pressable onPress={logout}>
            <LogOut size={24} color="#895100" />
          </Pressable>
        </View>
      </View>
      <FlatList
        data={liveOrders}
        keyExtractor={(order) => order.orderId}
        refreshing={isRefreshing}
        onRefresh={refresh}
        renderItem={({ item: order }) => (
          <OrderCard
            order={order}
            updatingKey={updatingKey}
            onApprove={(menuId) => approveItem(order.orderId, menuId)}
            onDeliver={(menuId) => markDelivered(order.orderId, menuId)}
            onCancel={(menuId) => cancelItem(order.orderId, menuId)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        ListEmptyComponent={
          <Text className="text-center text-gray-400 mt-10">No orders yet</Text>
        }
      />
    </SafeAreaView>
  );
}
