import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface DetailsScreenProps {
  banner: string;
  title: string;
  description: string;
  videoUrl: string;
}

export default function DetailsScreen({
  banner,
  title,
  description,
  videoUrl,
}: DetailsScreenProps) {
  const insets = useSafeAreaInsets();

  const handlePlay = () => {
    router.push({
      pathname: "/video/[id]",
      params: {
        id: "player",
        videoUrl: videoUrl,
        title: title,
      },
    });
  };

  const handleAddToWatchlist = () => {
    console.log("Add to watchlist button pressed");
  };

  return (
    <View className="flex-1 bg-black">
      <Image
        source={{ uri: banner }}
        style={{ position: "absolute", width: "100%", height: "100%" }}
        contentFit="cover"
      />
      <View className="flex-1 justify-end">
        <BlurView intensity={50} tint="dark" className="overflow-hidden">
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.9)"]}
            locations={[0, 1]}
            style={{ position: "absolute", width: "100%", height: "100%" }}
          />
          <View
            className="px-6 pt-8"
            style={{ paddingBottom: insets.bottom + 24 }}
          >
            <Text className="text-white text-3xl font-bold mb-3">{title}</Text>
            <Text className="text-gray-300 text-base leading-6 mb-6">
              {description}
            </Text>
            <View className="flex-row gap-3">
              <Pressable
                onPress={handlePlay}
                className="flex-1 bg-white py-3 rounded-lg items-center"
              >
                <Text className="text-black font-semibold text-base">Play</Text>
              </Pressable>
              <Pressable
                onPress={handleAddToWatchlist}
                className="flex-1 bg-gray-700 py-3 rounded-lg items-center"
              >
                <Text className="text-white font-semibold text-base">
                  Add to Watchlist
                </Text>
              </Pressable>
            </View>
          </View>
        </BlurView>
      </View>
    </View>
  );
}
