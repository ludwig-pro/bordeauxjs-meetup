import { useVideoPlayer, VideoView } from "expo-video";
import { useEvent } from "expo";
import { View, Pressable, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as ScreenOrientation from "expo-screen-orientation";
import { useEffect } from "react";

interface VideoPlayerScreenProps {
  videoUrl: string;
  title: string;
}

export default function VideoPlayerScreen({
  videoUrl,
  title,
}: VideoPlayerScreenProps) {
  const insets = useSafeAreaInsets();
  const player = useVideoPlayer(videoUrl, (player) => {
    player.loop = false;
    player.play();
  });

  useEvent(player, "playingChange", { isPlaying: player.playing });

  useEffect(() => {
    // Unlock orientation when entering video player
    ScreenOrientation.unlockAsync();

    return () => {
      // Lock back to portrait when leaving
      ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.PORTRAIT_UP,
      );
    };
  }, []);

  const handleClose = () => {
    router.back();
  };

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View
        className="flex-row items-center px-4 border-b border-gray-800"
        style={{
          paddingTop: insets.top + 8,
          paddingBottom: 12,
        }}
      >
        <Pressable onPress={handleClose} className="p-2 -ml-2">
          <Ionicons name="close" size={28} color="white" />
        </Pressable>
        <Text
          className="flex-1 text-white text-lg font-semibold ml-3"
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>

      {/* Video */}
      <VideoView
        player={player}
        style={{ flex: 1 }}
        allowsFullscreen
        contentFit="contain"
        nativeControls
      />
    </View>
  );
}
