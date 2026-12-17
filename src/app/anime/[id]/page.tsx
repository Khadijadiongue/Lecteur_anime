import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FavoriteButton } from "@/components/favorite-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getAnimeDetails } from "@/lib/anilist";

type AnimePageProps = {
  params: Promise<{ id: string }>;
};

const statusLabels: Record<string, string> = {
  FINISHED: "Terminée",
  RELEASING: "En cours",
  NOT_YET_RELEASED: "À venir",
  CANCELLED: "Annulée",
  HIATUS: "En pause",
};

const formatLabels: Record<string, string> = {
  TV: "Série TV",
  TV_SHORT: "Série courte",
  MOVIE: "Film",
  SPECIAL: "Spécial",
  OVA: "OVA",
  ONA: "ONA",
  MUSIC: "Clip musical",
};

export default function AnimePage({ params }: AnimePageProps) {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <Suspense fallback={<AnimeDetailsFallback />}>
        <AnimeDetailsContent params={params} />
      </Suspense>
      <SiteFooter />
    </main>
  );
}

function AnimeDetailsFallback() {
  return (
    <section
      aria-busy="true"
      className="mx-auto min-h-[65vh] w-full max-w-7xl px-6 pb-24 pt-10 lg:px-10"
    >
      <p className="eyebrow">
        <span aria-hidden="true" className="eyebrow-line" />
        FICHE ANIME
      </p>
      <p className="mt-5 text-sm text-white/60" role="status">
        Chargement de la fiche…
      </p>
      <div aria-hidden="true" className="detail-loading-skeleton mt-8" />
    </section>
  );
}

async function AnimeDetailsContent({ params }: AnimePageProps) {
  const { id: rawId } = await params;
  if (!/^\d+$/.test(rawId)) {
    notFound();
  }

  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id < 1 || id > 2_147_483_647) {
    notFound();
  }

  const result = await getAnimeDetails(id);
  if (!result.ok) {
    return (
      <section className="mx-auto min-h-[65vh] w-full max-w-7xl px-6 pb-24 pt-10 lg:px-10">
        <div className="status-panel" role="alert">
          <div>
            <p className="text-sm font-semibold text-white">
              La fiche de cet anime est momentanément indisponible.
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              La connexion à AniList a échoué. Réessayez dans quelques instants.
            </p>
          </div>
          <Link className="retry-link" href={`/anime/${id}`}>
            Réessayer <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    );
  }
  if (!result.anime) {
    notFound();
  }

  const { anime } = result;
  const trailerUrl =
    anime.trailer?.site === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${anime.trailer.id}`
      : anime.trailer?.site === "dailymotion"
        ? `https://www.dailymotion.com/embed/video/${anime.trailer.id}`
        : null;
  const details = [
    anime.format ? formatLabels[anime.format] ?? anime.format : null,
    anime.status ? statusLabels[anime.status] ?? null : null,
    anime.seasonYear?.toString() ?? null,
    anime.episodes ? `${anime.episodes} épisodes` : null,
    anime.duration ? `${anime.duration} min par épisode` : null,
  ].filter((detail): detail is string => detail !== null);

  return (
    <>
      <section
        aria-labelledby="anime-title"
        className="mx-auto w-full max-w-7xl px-6 pb-16 pt-8 lg:px-10"
      >
        <Link className="retry-link mb-8" href="/catalogue">
          <span aria-hidden="true">←</span> Retour au catalogue
        </Link>
        <div className="anime-detail-layout">
          <div className="detail-poster">
            {anime.imageUrl ? (
              <Image
                alt={`Affiche de ${anime.title}`}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 767px) 70vw, 320px"
                src={anime.imageUrl}
                unoptimized
              />
            ) : (
              <div className="poster-fallback">
                <span aria-hidden="true">{anime.title.charAt(0)}</span>
                <span>Visuel indisponible</span>
              </div>
            )}
            <FavoriteButton anime={anime} />
          </div>

          <div className="min-w-0">
            <p className="eyebrow">
              <span aria-hidden="true" className="eyebrow-line" />
              FICHE ANIME
            </p>
            <h1
              className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl"
              id="anime-title"
            >
              {anime.title}
            </h1>
            {anime.englishTitle ? (
              <p className="mt-3 text-lg text-white/55">
                {anime.englishTitle}
              </p>
            ) : null}

            {details.length > 0 ? (
              <ul
                aria-label="Informations sur l’anime"
                className="mt-6 flex flex-wrap gap-2"
              >
                {details.map((detail) => (
                  <li className="detail-chip" key={detail}>
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {anime.score !== null ? (
                <p
                  aria-label={`Note AniList : ${anime.score.toFixed(1)} sur 10`}
                  className="detail-score"
                >
                  <span>{anime.score.toFixed(1)}</span>
                  <span className="text-sm font-normal text-white/45">/ 10</span>
                </p>
              ) : (
                <p className="text-sm text-white/55">Note indisponible</p>
              )}
              {anime.genres.length > 0 ? (
                <p className="text-sm text-white/60">
                  {anime.genres.join(" · ")}
                </p>
              ) : null}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                Synopsis
              </h2>
              {anime.description ? (
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-white/70 sm:text-base">
                  {anime.description}
                </p>
              ) : (
                <p className="mt-4 text-sm leading-6 text-white/55">
                  Aucun synopsis n’est disponible pour cet anime.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="trailer-title"
        className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-10"
      >
        <div className="mb-6 border-t border-white/10 pt-7">
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-line" />
            À REGARDER
          </p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl"
            id="trailer-title"
          >
            Bande-annonce
          </h2>
        </div>
        {trailerUrl ? (
          <div className="detail-trailer">
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src={trailerUrl}
              title={`Bande-annonce de ${anime.title}`}
            />
          </div>
        ) : (
          <div className="status-panel" role="status">
            <p className="text-sm leading-6 text-white/60">
              Aucune bande-annonce compatible n’est disponible sur AniList pour
              le moment.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
