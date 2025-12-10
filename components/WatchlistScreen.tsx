import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useWatchlist } from "../contexts/WatchlistContext";
import { Movie } from "../hooks/useMovies";

export default function WatchlistScreen() {
  const insets = useSafeAreaInsets();
  const { watchlist, loading, removeFromWatchlist } = useWatchlist();

  const handleMoviePress = (movie: Movie) => {
    router.push({
      pathname: "/movie/[id]",
      params: {
        id: movie.id,
        banner: movie.images.poster_16x9,
        thumbnail: movie.images.thumbnail_450x253,
        title: movie.title,
        description: movie.description,
        videoUrl: movie.sources[0]?.url ?? "",
      },
    });
  };

  const renderItem = ({ item }: { item: Movie }) => (
    <Pressable
      onPress={() => handleMoviePress(item)}
      className="flex-row p-3 border-b border-gray-800"
    >
      <Image
        source={{ uri: item.images.thumbnail_450x253 }}
        style={{ width: 120, height: 68, borderRadius: 4 }}
        contentFit="cover"
      />
      <View className="flex-1 ml-3 justify-center">
        <Text className="text-white font-semibold" numberOfLines={1}>
          {item.title}
        </Text>
        <Text className="text-gray-400 text-sm mt-1" numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <Pressable
        onPress={() => removeFromWatchlist(item.id)}
        className="justify-center px-2"
      >
        <Ionicons name="trash-outline" size={22} color="#ef4444" />
      </Pressable>
    </Pressable>
  );

  if (loading) {
    return (
      <View className="flex-1 bg-[#121212] items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#121212]" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-800">
        <Text className="text-white text-2xl font-bold">My Watchlist</Text>
        <Text className="text-gray-400 mt-1">
          {watchlist.length} {watchlist.length === 1 ? "movie" : "movies"}
        </Text>
      </View>

      {/* List */}
      {watchlist.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Ionicons name="bookmark-outline" size={48} color="#4b5563" />
          <Text className="text-gray-500 mt-4 text-center px-8">
            Your watchlist is empty.{"\n"}Add movies from the home screen!
          </Text>
        </View>
      ) : (
        <FlatList
          data={watchlist}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: insets.bottom }}
        />
      )}
    </View>
  );
}
