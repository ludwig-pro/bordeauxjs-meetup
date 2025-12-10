import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useWatchlist } from "../contexts/WatchlistContext";
import { Movie } from "../hooks/useMovies";

interface DetailsScreenProps {
  id: string;
  banner: string;
  thumbnail: string;
  title: string;
  description: string;
  videoUrl: string;
}

export default function DetailsScreen({
  id,
  banner,
  thumbnail,
  title,
  description,
  videoUrl,
}: DetailsScreenProps) {
  const insets = useSafeAreaInsets();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  const inWatchlist = isInWatchlist(id);

  // Reconstruct movie object for watchlist
  const movie: Movie = {
    id,
    title,
    description,
    images: {
      poster_16x9: banner,
      thumbnail_450x253: thumbnail,
    },
    sources: [{ type: "mp4", url: videoUrl }],
  };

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

  const handleToggleWatchlist = () => {
    toggleWatchlist(movie);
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
                className="flex-1 bg-white py-3 rounded-lg items-center flex-row justify-center"
              >
                <Ionicons name="play" size={20} color="black" />
                <Text className="text-black font-semibold text-base ml-2">
                  Play
                </Text>
              </Pressable>
              <Pressable
                onPress={handleToggleWatchlist}
                className={`flex-1 py-3 rounded-lg items-center flex-row justify-center ${
                  inWatchlist ? "bg-green-600" : "bg-gray-700"
                }`}
              >
                <Ionicons
                  name={inWatchlist ? "checkmark" : "bookmark-outline"}
                  size={20}
                  color="white"
                />
                <Text className="text-white font-semibold text-base ml-2">
                  {inWatchlist ? "In Watchlist" : "Watchlist"}
                </Text>
              </Pressable>
            </View>
          </View>
        </BlurView>
      </View>
    </View>
  );
}
