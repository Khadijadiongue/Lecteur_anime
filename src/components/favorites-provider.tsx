"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { AnimeSummary } from "@/lib/anime";
import {
  getFavoritesSnapshot,
  getServerFavoritesSnapshot,
  subscribeToFavorites,
  toggleStoredFavorite,
  type FavoritesSnapshot,
} from "@/lib/favorites-store";

type FavoritesContextValue = FavoritesSnapshot & {
  toggleFavorite: (anime: AnimeSummary) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToFavorites,
    getFavoritesSnapshot,
    getServerFavoritesSnapshot,
  );
  const value = { ...snapshot, toggleFavorite: toggleStoredFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {snapshot.storageError ? (
        <p className="storage-warning" role="alert">
          {snapshot.storageError}
        </p>
      ) : null}
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites doit être utilisé dans FavoritesProvider.");
  }
  return context;
}
