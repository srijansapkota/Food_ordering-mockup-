import { FlatList, Image, Pressable, Text, View } from "react-native";
import { Category } from "@/features/customer/menu/types/menu.types";

type SelectMenuCategoryProps = {
  selectedId: number;
  setSelectedId: (id: number) => void;
  filterOptions: Category[];
};

export const SelectMenuCategory = ({
  selectedId,
  setSelectedId,
  filterOptions,
}: SelectMenuCategoryProps) => {
  return (
    <>
      <View className="flex-row items-center justify-between px-5 pt-4 pb-4">
        <View className="flex-row items-center gap-2">
          <Image
            source={require("@/assets/images/Icon.webp")}
            className="w-10 h-10 rounded-xl"
            resizeMode="cover"
          />
          <Text className="text-2xl font-bold text-[#895100] tracking-tight">
            Food Ordering(Mockup)
          </Text>
        </View>
      </View>

      <View className="p-4">
        <Text className="text-xs font-semibold text-[#895100] tracking-widest uppercase mb-1">
          Fresh & Tasty
        </Text>
        <Text className="text-2xl font-bold text-gray-900 leading-tight">
          What would you like to eat today?
        </Text>
      </View>

      <View>
        <FlatList
          data={[{ categoryId: 0, title: "All" }, ...filterOptions]}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedId(item.categoryId)}
              className={`px-5 py-2 rounded-full border ${
                selectedId === item.categoryId ? "bg-[#895100] border-[#895100]" : "bg-[#00a369] text-[#006A62] border-gray-200"
              }`}
            >
              <Text className={`text-sm font-semibold ${selectedId === item.categoryId ? "text-white" : "text-gray-100"}`}>
                {item.title}
              </Text>
            </Pressable>
          )}
          keyExtractor={(item) => item.categoryId.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="px-5 gap-3 mb-4"
        />
      </View>
    </>
  );
};