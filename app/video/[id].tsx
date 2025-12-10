import { useLocalSearchParams } from "expo-router";
import VideoPlayerScreen from "../../components/VideoPlayerScreen";

export default function VideoPlayer() {
  const { videoUrl, title } = useLocalSearchParams<{
    videoUrl: string;
    title: string;
  }>();

  return <VideoPlayerScreen videoUrl={videoUrl ?? ""} title={title ?? ""} />;
}
