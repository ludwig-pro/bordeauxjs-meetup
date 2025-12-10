import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";

const API_URL =
  "https://raw.githubusercontent.com/efahsl/scrap-tv-feed/refs/heads/main/catalog-fullUrls-720p.json";

interface Movie {
  id: string;
  title: string;
  description: string;
  images: {
    poster_16x9: string;
    thumbnail_450x253: string;
  };
  sources: { type: string; url: string }[];
}

const isWeb = Platform.OS === "web";

// 16:9 aspect ratio
const ASPECT_RATIO = 16 / 9;
const BORDER_WIDTH = 4;
const ITEM_GAP = 12;
const WEB_ITEM_WIDTH = 280;
const CONTAINER_PADDING = 16;

export default function HomeScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const itemRefs = useRef<Map<number, View>>(new Map());
  const { width: screenWidth } = useWindowDimensions();

  // Calculate number of columns for web grid
  const numColumns = isWeb
    ? Math.max(
        1,
        Math.floor(
          (screenWidth - CONTAINER_PADDING * 2) / (WEB_ITEM_WIDTH + ITEM_GAP),
        ),
      )
    : 1;

  // Calculate image dimensions based on platform
  const getImageDimensions = () => {
    if (isWeb) {
      // Calculate width to fill available space evenly
      const availableWidth =
        screenWidth - CONTAINER_PADDING * 2 - ITEM_GAP * (numColumns - 1);
      const width = Math.floor(availableWidth / numColumns) - BORDER_WIDTH * 2;
      return { width, height: width / ASPECT_RATIO };
    } else {
      // Full width minus padding for native vertical list
      const width = screenWidth - 32 - BORDER_WIDTH * 2;
      return { width, height: width / ASPECT_RATIO };
    }
  };

  const { width: imageWidth, height: imageHeight } = getImageDimensions();

  useEffect(() => {
    fetchMovies();
  }, []);

  // Auto-focus first item on web after movies load
  useEffect(() => {
    if (isWeb && movies.length > 0) {
      const firstItem = itemRefs.current.get(0);
      if (firstItem) {
        (firstItem as unknown as HTMLElement).focus?.();
      }
    }
  }, [movies]);

  const fetchMovies = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      console.log("Fetched movies:", data.items.length, "items");
      setMovies(data.items);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePress = (movie: Movie) => {
    router.push({
      pathname: "/movie/[id]",
      params: {
        id: movie.id,
        title: movie.title,
        description: movie.description,
        banner: movie.images.poster_16x9,
        thumbnail: movie.images.thumbnail_450x253,
        videoUrl: movie.sources[0]?.url ?? "",
      },
    });
  };

  // Handle keyboard navigation for grid
  const handleKeyDown = (event: React.KeyboardEvent, currentIndex: number) => {
    if (!isWeb) return;

    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
        if (currentIndex > 0) {
          nextIndex = currentIndex - 1;
        }
        break;
      case "ArrowRight":
        if (currentIndex < movies.length - 1) {
          nextIndex = currentIndex + 1;
        }
        break;
      case "ArrowUp":
        if (currentIndex >= numColumns) {
          nextIndex = currentIndex - numColumns;
        }
        break;
      case "ArrowDown":
        if (currentIndex + numColumns < movies.length) {
          nextIndex = currentIndex + numColumns;
        }
        break;
      default:
        return;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextItem = itemRefs.current.get(nextIndex);
      if (nextItem) {
        (nextItem as unknown as HTMLElement).focus?.();
      }
    }
  };

  const renderItem = ({ item, index }: { item: Movie; index: number }) => {
    const isFocused = focusedIndex === index;
    // Add right margin except for last item in row (web grid)
    const isLastInRow = isWeb && (index + 1) % numColumns === 0;

    return (
      <Pressable
        ref={(ref) => {
          if (ref) {
            itemRefs.current.set(index, ref as unknown as View);
          }
        }}
        onPress={() => handlePress(item)}
        onFocus={() => setFocusedIndex(index)}
        onBlur={() => setFocusedIndex(null)}
        // @ts-expect-error - onKeyDown is web-only
        onKeyDown={
          isWeb
            ? (e: React.KeyboardEvent) => handleKeyDown(e, index)
            : undefined
        }
        style={{
          borderWidth: BORDER_WIDTH,
          borderColor: isFocused ? "white" : "transparent",
          borderRadius: 4,
          marginRight: isWeb && !isLastInRow ? ITEM_GAP : 0,
          marginBottom: ITEM_GAP,
        }}
        tabIndex={isWeb ? 0 : undefined}
      >
        <Image
          source={{ uri: item.images.thumbnail_450x253 }}
          style={{
            width: imageWidth,
            height: imageHeight,
            borderRadius: 2,
          }}
          contentFit="cover"
          transition={200}
        />
      </Pressable>
    );
  };

  if (loading) {
    return (
      <View className="flex-1 bg-[#121212] items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#121212] pt-12 px-4">
      <Text className="text-white text-xl font-bold mb-4">Latest Releases</Text>
      <FlatList
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        key={numColumns} // Force re-render when columns change
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 16,
        }}
      />
    </View>
  );
}
