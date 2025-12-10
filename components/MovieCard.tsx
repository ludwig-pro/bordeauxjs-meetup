import { forwardRef } from "react";
import { Platform, Pressable, View } from "react-native";
import { Image } from "expo-image";

const isWeb = Platform.OS === "web";

interface Movie {
  id: string;
  title: string;
  images: {
    poster_16x9: string;
    thumbnail_450x253: string;
  };
}

interface MovieCardProps {
  movie: Movie;
  width: number;
  height: number;
  isFocused?: boolean;
  onPress: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  style?: object;
}

const BORDER_WIDTH = 4;

export const MovieCard = forwardRef<View, MovieCardProps>(
  (
    {
      movie,
      width,
      height,
      isFocused,
      onPress,
      onFocus,
      onBlur,
      onKeyDown,
      style,
    },
    ref,
  ) => {
    return (
      <Pressable
        ref={ref}
        onPress={onPress}
        onFocus={onFocus}
        onBlur={onBlur}
        // @ts-expect-error - onKeyDown is web-only
        onKeyDown={onKeyDown}
        style={[
          {
            borderWidth: BORDER_WIDTH,
            borderColor: isFocused ? "white" : "transparent",
            borderRadius: 4,
          },
          style,
        ]}
        tabIndex={isWeb ? 0 : undefined}
      >
        <Image
          source={{ uri: movie.images.thumbnail_450x253 }}
          style={{
            width,
            height,
            borderRadius: 2,
          }}
          contentFit="cover"
          transition={200}
        />
      </Pressable>
    );
  },
);
