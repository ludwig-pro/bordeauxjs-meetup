import { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useMovies, Movie } from "../hooks/useMovies";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { movies, loading } = useMovies();
  const [query, setQuery] = useState("");

  const filteredMovies = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(lowerQuery) ||
        movie.description.toLowerCase().includes(lowerQuery),
    );
  }, [movies, query]);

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
      {/* Search Input */}
      <View className="px-4 py-3">
        <View className="flex-row items-center bg-gray-800 rounded-lg px-3 py-2">
          <Ionicons name="search" size={20} color="#9ca3af" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search movies..."
            placeholderTextColor="#9ca3af"
            className="flex-1 ml-2 text-white text-base"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Results */}
      {query.trim() === "" ? (
        <View className="flex-1 items-center justify-center">
          <Ionicons name="search" size={48} color="#4b5563" />
          <Text className="text-gray-500 mt-4 text-center px-8">
            Search for movies by title or description
          </Text>
        </View>
      ) : filteredMovies.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Ionicons name="film-outline" size={48} color="#4b5563" />
          <Text className="text-gray-500 mt-4 text-center px-8">
            No movies found for "{query}"
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredMovies}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: insets.bottom }}
        />
      )}
    </View>
  );
}
