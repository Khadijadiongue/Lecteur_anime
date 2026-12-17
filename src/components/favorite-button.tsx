"use client";

import type { AnimeSummary } from "@/lib/anime";
import { useFavorites } from "@/components/favorites-provider";

export function FavoriteButton({ anime }: { anime: AnimeSummary }) {
  const { favorites, isLoaded, toggleFavorite } = useFavorites();
  const isFavorite = favorites.some((favorite) => favorite.id === anime.id);
  const label = isFavorite
    ? `Retirer ${anime.title} des favoris`
    : `Ajouter ${anime.title} aux favoris`;

  return (
    <button
      aria-label={label}
      aria-pressed={isFavorite}
      className="favorite-toggle"
      disabled={!isLoaded}
      onClick={() => toggleFavorite(anime)}
      title={label}
      type="button"
    >
      <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
    </button>
  );
}
