import {
  FAVORITES_STORAGE_KEY,
  parseFavorites,
} from "@/lib/favorite-storage";
import type { AnimeSummary } from "@/lib/anime";

export type FavoritesSnapshot = {
  favorites: AnimeSummary[];
  isLoaded: boolean;
  storageError: string | null;
};

const serverSnapshot: FavoritesSnapshot = {
  favorites: [],
  isLoaded: false,
  storageError: null,
};

let snapshot = serverSnapshot;
let initialized = false;
const listeners = new Set<() => void>();

function readSnapshot(rawValue: string | null): FavoritesSnapshot {
  try {
    const favorites =
      rawValue === null ? [] : parseFavorites(JSON.parse(rawValue));
    return { favorites, isLoaded: true, storageError: null };
  } catch (error) {
    console.error("Impossible de lire les favoris locaux.", error);
    return {
      favorites: [],
      isLoaded: true,
      storageError: "Les favoris enregistrés sont illisibles sur cet appareil.",
    };
  }
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function handleStorageChange(event: StorageEvent) {
  if (
    event.key !== FAVORITES_STORAGE_KEY &&
    event.key !== null
  ) {
    return;
  }

  snapshot = readSnapshot(event.newValue);
  notifyListeners();
}

export function subscribeToFavorites(listener: () => void) {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    if (!initialized) {
      initialized = true;
      try {
        snapshot = readSnapshot(
          window.localStorage.getItem(FAVORITES_STORAGE_KEY),
        );
      } catch (error) {
        console.error("Impossible d’accéder aux favoris locaux.", error);
        snapshot = {
          favorites: [],
          isLoaded: true,
          storageError:
            "Le stockage local est indisponible sur cet appareil.",
        };
      }
    }

    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

export function getFavoritesSnapshot() {
  return snapshot;
}

export function getServerFavoritesSnapshot() {
  return serverSnapshot;
}

export function toggleStoredFavorite(anime: AnimeSummary) {
  if (typeof window === "undefined" || !snapshot.isLoaded) {
    return;
  }

  const favorites = snapshot.favorites.some(
    (favorite) => favorite.id === anime.id,
  )
    ? snapshot.favorites.filter((favorite) => favorite.id !== anime.id)
    : [anime, ...snapshot.favorites];

  try {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favorites),
    );
    snapshot = { favorites, isLoaded: true, storageError: null };
  } catch (error) {
    console.error("Impossible d’enregistrer les favoris localement.", error);
    snapshot = {
      favorites,
      isLoaded: true,
      storageError:
        "Les favoris ne peuvent pas être enregistrés dans le stockage local.",
    };
  }

  notifyListeners();
}
