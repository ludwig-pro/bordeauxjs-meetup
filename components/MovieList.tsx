import { FlatList, useWindowDimensions } from "react-native";
import { Movie } from "../hooks/useMovies";
import { MovieCard } from "./MovieCard";

const ASPECT_RATIO = 16 / 9;
const BORDER_WIDTH = 4;
const ITEM_GAP = 12;

interface MovieListProps {
  movies: Movie[];
  onMoviePress: (movie: Movie) => void;
}

export function MovieList({ movies, onMoviePress }: MovieListProps) {
  const { width: screenWidth } = useWindowDimensions();

  const imageWidth = screenWidth - 32 - BORDER_WIDTH * 2;
  const imageHeight = imageWidth / ASPECT_RATIO;

  return (
    <FlatList
      data={movies}
      renderItem={({ item }) => (
        <MovieCard
          movie={item}
          width={imageWidth}
          height={imageHeight}
          onPress={() => onMoviePress(item)}
          style={{ marginBottom: ITEM_GAP }}
        />
      )}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 16 }}
    />
  );
}
