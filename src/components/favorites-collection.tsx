"use client";

import Link from "next/link";
import { AnimeCard } from "@/components/anime-card";
import { useFavorites } from "@/components/favorites-provider";

export function FavoritesCollection() {
  const { favorites, isLoaded } = useFavorites();

  if (!isLoaded) {
    return (
      <p className="status-panel text-sm text-white/60" role="status">
        Chargement de vos favoris…
      </p>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="status-panel">
        <div>
          <p className="text-sm font-semibold text-white">
            Vous n’avez pas encore de favoris.
          </p>
          <p className="mt-2 text-sm leading-6 text-white/60">
            Ajoutez un anime avec le cœur pour le retrouver ici.
          </p>
        </div>
        <Link className="retry-link" href="/catalogue">
          Parcourir le catalogue <span aria-hidden="true">↗</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6">
      {favorites.map((anime, index) => (
        <AnimeCard
          anime={anime}
          eagerImage={index === 0}
          key={anime.id}
        />
      ))}
    </div>
  );
}
