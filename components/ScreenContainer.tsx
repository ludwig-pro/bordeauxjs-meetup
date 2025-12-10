import { ReactNode } from "react";
import { View } from "react-native";

interface ScreenContainerProps {
  children: ReactNode;
  centered?: boolean;
}

export function ScreenContainer({ children, centered }: ScreenContainerProps) {
  return (
    <View
      className={`flex-1 bg-[#121212] ${centered ? "items-center justify-center" : "pt-12 px-4"}`}
    >
      {children}
    </View>
  );
}
