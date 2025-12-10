import { useEffect, useRef, useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { Movie } from "../hooks/useMovies";
import { MovieCard } from "./MovieCard";

const ASPECT_RATIO = 16 / 9;
const BORDER_WIDTH = 4;
const ITEM_GAP = 12;
const WEB_ITEM_WIDTH = 280;
const CONTAINER_PADDING = 16;

interface MovieGridProps {
  movies: Movie[];
  onMoviePress: (movie: Movie) => void;
}

export function MovieGrid({ movies, onMoviePress }: MovieGridProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const itemRefs = useRef<Map<number, View>>(new Map());
  const { width: screenWidth } = useWindowDimensions();

  const numColumns = Math.max(
    1,
    Math.floor(
      (screenWidth - CONTAINER_PADDING * 2) / (WEB_ITEM_WIDTH + ITEM_GAP),
    ),
  );

  const availableWidth =
    screenWidth - CONTAINER_PADDING * 2 - ITEM_GAP * (numColumns - 1);
  const imageWidth = Math.floor(availableWidth / numColumns) - BORDER_WIDTH * 2;
  const imageHeight = imageWidth / ASPECT_RATIO;

  useEffect(() => {
    if (movies.length > 0) {
      const firstItem = itemRefs.current.get(0);
      if (firstItem) {
        (firstItem as unknown as HTMLElement).focus?.();
      }
    }
  }, [movies]);

  const handleKeyDown = (event: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
        if (currentIndex > 0) nextIndex = currentIndex - 1;
        break;
      case "ArrowRight":
        if (currentIndex < movies.length - 1) nextIndex = currentIndex + 1;
        break;
      case "ArrowUp":
        if (currentIndex >= numColumns) nextIndex = currentIndex - numColumns;
        break;
      case "ArrowDown":
        if (currentIndex + numColumns < movies.length)
          nextIndex = currentIndex + numColumns;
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

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View className="flex-row flex-wrap">
        {movies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            ref={(ref) => {
              if (ref) itemRefs.current.set(index, ref);
            }}
            movie={movie}
            width={imageWidth}
            height={imageHeight}
            isFocused={focusedIndex === index}
            onPress={() => onMoviePress(movie)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              marginRight: (index + 1) % numColumns !== 0 ? ITEM_GAP : 0,
              marginBottom: ITEM_GAP,
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
}
