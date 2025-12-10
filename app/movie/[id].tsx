import { useLocalSearchParams } from "expo-router";
import DetailsScreen from "../../components/DetailsScreen";

export default function MovieDetails() {
  const { title, description, banner, videoUrl } = useLocalSearchParams<{
    title: string;
    description: string;
    banner: string;
    videoUrl: string;
  }>();

  return (
    <DetailsScreen
      banner={banner ?? ""}
      title={title ?? ""}
      description={description ?? ""}
      videoUrl={videoUrl ?? ""}
    />
  );
}
