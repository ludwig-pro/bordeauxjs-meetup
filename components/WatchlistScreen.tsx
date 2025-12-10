import { View, Text } from "react-native";

export default function WatchlistScreen() {
  return (
    <View className="flex-1 bg-[#121212] items-center justify-center">
      <Text className="text-white text-2xl font-bold">My Watchlist</Text>
      <Text className="text-gray-400 mt-2">
        Your saved movies will appear here
      </Text>
    </View>
  );
}
