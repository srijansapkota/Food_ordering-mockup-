import { Text, View, FlatList, Pressable, ActivityIndicator, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import useItemsStore from "@/common/storage/useItemsStore";
import { useIndexMenu } from "@/features/menu/customer/hooks/useIndexMenu";
import { IndexListHeader } from "@/features/menu/customer/ui/IndexListHeader";
import { showToast } from "@/common/ui/Toast";
import { getMenuImageUrl } from "@/common/api/cloudinary";
import { formatPrice } from "@/common/ui/price";

export default function App() {
  const { addItem } = useItemsStore();
  const { filteredMenu, loading, selectedId, setSelectedId, filterOptions } = useIndexMenu();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  if (loading) {
    return (
      <SafeAreaView className="flex justify-center h-screen">
        <ActivityIndicator size="small" color="#895100" />
      </SafeAreaView>
)};
return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.menuItemId.toString()}
        ListHeaderComponent={
          <IndexListHeader
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            filterOptions={filterOptions}
            isDropdownOpen={isDropdownOpen}
            setIsDropdownOpen={setIsDropdownOpen}
          />
        }
        renderItem={({ item }) => {
          const handleAddition = () => {
            addItem({
              id: item.menuItemId,
              price: item.price,
              title: item.title,
              category: item.categoryId,
              image: item.image
            });
            showToast("Item added to Cart")
          };
          return (
            <View className="mx-5 mb-4 p-4  rounded-2xl border border-[#895100] flex-row items-center">
              {loading && <ActivityIndicator />}
              <View className="w-14 h-14 bg-orange-50 rounded-xl items-center justify-center overflow-hidden">
                <Image
                  source={{ uri: getMenuImageUrl(item.image) }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <View className="flex-1 ml-3">
                <Text className="text-sm font-bold text-gray-900">{item.title}</Text>
              </View>
              <View className="items-end gap-2">
                <Text className="text-sm font-bold text-[#895100]">{formatPrice(item.price)}</Text>
                <Pressable
                  className="bg-[#895100] w-8 h-8 rounded-full items-center justify-center"
                  onPress={handleAddition}
                >
                  <Text className="text-white text-lg font-bold">+</Text>
                </Pressable>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}
