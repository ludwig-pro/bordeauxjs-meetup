import { useState, useEffect, useRef } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import { usePathname, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: "home" as const },
  { name: "Search", href: "/search", icon: "search" as const },
  { name: "Watchlist", href: "/watchlist", icon: "bookmark" as const },
];

const DRAWER_WIDTH = 280;

interface WebDrawerProps {
  children: React.ReactNode;
}

export function WebDrawer({ children }: WebDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: isOpen ? 0 : -DRAWER_WIDTH,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.timing(overlayAnim, {
        toValue: isOpen ? 0.5 : 0,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isOpen, slideAnim, overlayAnim]);

  const handleNavigation = (href: string) => {
    router.push(href as "/");
    setIsOpen(false);
  };

  return (
    <View className="flex-1 bg-[#121212]">
      {/* Header with burger menu */}
      <View className="h-14 flex-row items-center px-4 border-b border-gray-800 bg-[#121212]">
        <Pressable onPress={() => setIsOpen(true)} className="p-2 -ml-2">
          <Ionicons name="menu" size={28} color="white" />
        </Pressable>
        <Text className="text-white text-lg font-semibold ml-3">Movies</Text>
      </View>

      {/* Content */}
      <View className="flex-1">{children}</View>

      {/* Overlay */}
      {isOpen && (
        <Pressable
          onPress={() => setIsOpen(false)}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        >
          <Animated.View
            style={{
              flex: 1,
              backgroundColor: "black",
              opacity: overlayAnim,
            }}
          />
        </Pressable>
      )}

      {/* Drawer */}
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: DRAWER_WIDTH,
          transform: [{ translateX: slideAnim }],
        }}
        className="bg-[#1a1a1a]"
      >
        {/* Drawer header */}
        <View className="h-14 flex-row items-center justify-between px-4 border-b border-gray-800">
          <Text className="text-white text-xl font-bold">Movies</Text>
          <Pressable onPress={() => setIsOpen(false)} className="p-2 -mr-2">
            <Ionicons name="close" size={24} color="white" />
          </Pressable>
        </View>

        {/* Nav items */}
        <View className="p-3">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Pressable
                key={item.name}
                onPress={() => handleNavigation(item.href)}
                className={`flex-row items-center p-4 rounded-lg mb-1 ${
                  isActive ? "bg-gray-700" : ""
                }`}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={isActive ? "white" : "#888"}
                />
                <Text
                  className={`ml-4 text-lg ${
                    isActive ? "text-white font-medium" : "text-gray-400"
                  }`}
                >
                  {item.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>
    </View>
  );
}
