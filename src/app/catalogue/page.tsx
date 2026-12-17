import Link from "next/link";
import { Suspense } from "react";
import { AnimeCard } from "@/components/anime-card";
import { AnimeSearchForm } from "@/components/anime-search-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ANIME_GENRES } from "@/lib/anime";
import { getAnimeCatalog } from "@/lib/anilist";

type CatalogSearchParams = {
  q?: string | string[];
  genre?: string | string[];
};

type CatalogPageProps = {
  searchParams: Promise<CatalogSearchParams>;
};

export default function CatalogPage({ searchParams }: CatalogPageProps) {
  return (
    <main className="min-h-screen">
      <SiteHeader activePage="catalogue" />
      <Suspense fallback={<CatalogFallback />}>
        <CatalogContent searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </main>
  );
}

function CatalogFallback() {
  return (
    <section
      aria-busy="true"
      className="mx-auto min-h-[65vh] w-full max-w-7xl px-6 pb-24 pt-10 lg:px-10"
    >
      <p className="eyebrow">
        <span aria-hidden="true" className="eyebrow-line" />
        ANIME À DÉCOUVRIR
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl">
        Le catalogue
      </h1>
      <p className="mt-3 text-sm text-white/60" role="status">
        Chargement des anime…
      </p>
      <div
        aria-hidden="true"
        className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div className="anime-poster opacity-40" key={index} />
        ))}
      </div>
    </section>
  );
}

async function CatalogContent({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const rawGenre = Array.isArray(params.genre)
    ? params.genre[0]
    : params.genre;
  const query = rawQuery?.trim().slice(0, 80) ?? "";
  const genre = ANIME_GENRES.find((candidate) => candidate === rawGenre) ?? "";
  const result = await getAnimeCatalog(query, genre);
  const retryUrl = new URLSearchParams();
  if (query) retryUrl.set("q", query);
  if (genre) retryUrl.set("genre", genre);
  const retryHref = retryUrl.size > 0 ? `/catalogue?${retryUrl}` : "/catalogue";

  return (
    <section
      aria-labelledby="catalog-title"
      className="mx-auto min-h-[65vh] w-full max-w-7xl px-6 pb-24 pt-10 lg:px-10"
    >
      <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-line" />
            ANIME À DÉCOUVRIR
          </p>
          <h1
            className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl"
            id="catalog-title"
          >
            Le catalogue
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
            Recherchez un titre ou explorez les anime par genre. Les affiches
            proviennent du catalogue AniList.
          </p>
        </div>
        {query || genre ? (
          <Link className="retry-link" href="/catalogue">
            Effacer les filtres <span aria-hidden="true">×</span>
          </Link>
        ) : null}
      </div>

      <AnimeSearchForm genre={genre} query={query} showGenre />

      <div className="mt-12">
        {result.ok ? (
          result.items.length > 0 ? (
            <>
              <p className="mb-6 text-sm text-white/60" role="status">
                {result.items.length} anime affiché
                {result.items.length === 1 ? "" : "s"}
                {query ? ` pour « ${query} »` : ""}
                {genre ? ` · ${genre}` : ""}
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6">
                {result.items.map((anime, index) => (
                  <AnimeCard
                    anime={anime}
                    eagerImage={index === 0}
                    key={anime.id}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="status-panel" role="status">
              <div>
                <p className="text-sm font-semibold text-white">
                  Aucun anime ne correspond à ces critères.
                </p>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Essayez un autre titre ou choisissez un autre genre.
                </p>
              </div>
              <Link className="retry-link" href="/catalogue">
                Voir les tendances <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )
        ) : (
          <div className="status-panel" role="alert">
            <div>
              <p className="text-sm font-semibold text-white">
                Le catalogue est momentanément indisponible.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                La connexion à AniList a échoué. Vérifiez votre connexion puis
                réessayez.
              </p>
            </div>
            <Link className="retry-link" href={retryHref}>
              Réessayer <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
