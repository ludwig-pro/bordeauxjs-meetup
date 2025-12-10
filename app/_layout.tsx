import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { WatchlistProvider } from "../contexts/WatchlistContext";

export default function RootLayout() {
  return (
    <WatchlistProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="movie/[id]"
          options={{
            headerShown: true,
            headerTransparent: true,
            headerTitle: "",
            headerTintColor: "white",
            headerBackTitle: "Back",
          }}
        />
        <Stack.Screen
          name="video/[id]"
          options={{
            headerShown: false,
            presentation: "fullScreenModal",
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </WatchlistProvider>
  );
}
