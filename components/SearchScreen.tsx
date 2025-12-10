import { View, Text } from "react-native";

export default function SearchScreen() {
  return (
    <View className="flex-1 bg-[#121212] items-center justify-center">
      <Text className="text-white text-2xl font-bold">Search</Text>
      <Text className="text-gray-400 mt-2">Find your favorite movies</Text>
    </View>
  );
}
