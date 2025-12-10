import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Movie } from "../hooks/useMovies";

const WATCHLIST_KEY = "watchlist";

interface WatchlistContextType {
  watchlist: Movie[];
  loading: boolean;
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: string) => void;
  isInWatchlist: (movieId: string) => boolean;
  toggleWatchlist: (movie: Movie) => void;
}

const WatchlistContext = createContext<WatchlistContextType | null>(null);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  // Load watchlist from storage on mount
  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const stored = await AsyncStorage.getItem(WATCHLIST_KEY);
        if (stored) {
          setWatchlist(JSON.parse(stored));
        }
      } catch (error) {
        console.error("Error loading watchlist:", error);
      } finally {
        setLoading(false);
      }
    };
    loadWatchlist();
  }, []);

  const saveWatchlist = useCallback(async (newWatchlist: Movie[]) => {
    try {
      await AsyncStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist));
    } catch (error) {
      console.error("Error saving watchlist:", error);
    }
  }, []);

  const addToWatchlist = useCallback(
    (movie: Movie) => {
      setWatchlist((prev) => {
        if (prev.some((m) => m.id === movie.id)) {
          return prev;
        }
        const newWatchlist = [...prev, movie];
        saveWatchlist(newWatchlist);
        return newWatchlist;
      });
    },
    [saveWatchlist],
  );

  const removeFromWatchlist = useCallback(
    (movieId: string) => {
      setWatchlist((prev) => {
        const newWatchlist = prev.filter((m) => m.id !== movieId);
        saveWatchlist(newWatchlist);
        return newWatchlist;
      });
    },
    [saveWatchlist],
  );

  const isInWatchlist = useCallback(
    (movieId: string) => {
      return watchlist.some((m) => m.id === movieId);
    },
    [watchlist],
  );

  const toggleWatchlist = useCallback(
    (movie: Movie) => {
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);
      } else {
        addToWatchlist(movie);
      }
    },
    [isInWatchlist, addToWatchlist, removeFromWatchlist],
  );

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        loading,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        toggleWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return context;
}
