import Image from "next/image";
import Link from "next/link";
import type { AnimeSummary } from "@/lib/anime";
import { FavoriteButton } from "@/components/favorite-button";

type AnimeCardProps = {
  anime: AnimeSummary;
  position?: number;
  eagerImage?: boolean;
};

export function AnimeCard({ anime, position, eagerImage = false }: AnimeCardProps) {
  const detailHref = `/anime/${anime.id}`;

  return (
    <article className="anime-card group">
      <div className="anime-poster">
        <Link
          aria-label={`Voir la fiche de ${anime.title}`}
          className="poster-link"
          href={detailHref}
        >
          {anime.imageUrl ? (
            <Image
              alt={`Affiche de ${anime.title}`}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              fill
              loading={eagerImage ? "eager" : undefined}
              sizes="(max-width: 640px) 44vw, (max-width: 1024px) 28vw, 15vw"
              src={anime.imageUrl}
              unoptimized
            />
          ) : (
            <span className="poster-fallback">
              <span aria-hidden="true">{anime.title.charAt(0)}</span>
              <span>Visuel indisponible</span>
            </span>
          )}
        </Link>
        {position ? (
          <span className="poster-number">
            {String(position).padStart(2, "0")}
          </span>
        ) : null}
        <FavoriteButton anime={anime} />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-white">
            <Link
              className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              href={detailHref}
            >
              {anime.title}
            </Link>
          </h3>
          {anime.englishTitle ? (
            <p className="mt-1 truncate text-xs text-white/40">
              {anime.englishTitle}
            </p>
          ) : null}
        </div>
        {anime.score !== null ? (
          <span
            aria-label={`Note ${anime.score.toFixed(1)} sur 10`}
            className="shrink-0 text-xs font-medium text-accent"
          >
            {anime.score.toFixed(1)}
          </span>
        ) : null}
      </div>
      {anime.genres.length > 0 ? (
        <p className="mt-2 truncate text-[11px] text-white/40">
          {anime.genres.slice(0, 2).join(" · ")}
        </p>
      ) : null}
    </article>
  );
}
