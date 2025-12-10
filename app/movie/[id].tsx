import { useLocalSearchParams } from "expo-router";
import DetailsScreen from "../../components/DetailsScreen";

export default function MovieDetails() {
  const { id, title, description, banner, thumbnail, videoUrl } =
    useLocalSearchParams<{
      id: string;
      title: string;
      description: string;
      banner: string;
      thumbnail: string;
      videoUrl: string;
    }>();

  return (
    <DetailsScreen
      id={id ?? ""}
      banner={banner ?? ""}
      thumbnail={thumbnail ?? ""}
      title={title ?? ""}
      description={description ?? ""}
      videoUrl={videoUrl ?? ""}
    />
  );
}
