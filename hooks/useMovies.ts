import { useEffect, useState } from "react";

const API_URL =
  "https://raw.githubusercontent.com/efahsl/scrap-tv-feed/refs/heads/main/catalog-fullUrls-720p.json";

export interface Movie {
  id: string;
  title: string;
  description: string;
  images: {
    poster_16x9: string;
    thumbnail_450x253: string;
  };
  sources: { type: string; url: string }[];
}

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setMovies(data.items);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Failed to fetch movies"),
        );
        console.error("Error fetching movies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return { movies, loading, error };
}
