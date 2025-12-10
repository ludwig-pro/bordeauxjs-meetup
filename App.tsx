import "./global.css";

import { StatusBar } from "expo-status-bar";
import HomeScreen from "./components/HomeScreen";

export default function App() {
  return (
    <>
      <HomeScreen />
      <StatusBar style="light" />
    </>
  );
}
