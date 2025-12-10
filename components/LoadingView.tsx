import { ActivityIndicator } from "react-native";
import { ScreenContainer } from "./ScreenContainer";

export function LoadingView() {
  return (
    <ScreenContainer centered>
      <ActivityIndicator size="large" color="white" />
    </ScreenContainer>
  );
}
