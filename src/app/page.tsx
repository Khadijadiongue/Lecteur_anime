import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AnimeCard } from "@/components/anime-card";
import { AnimeSearchForm } from "@/components/anime-search-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ANYA_PORTRAIT_URL } from "@/lib/anime";
import { getTrendingAnime } from "@/lib/anilist";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <SiteHeader />
      <Hero />
      <section
        aria-labelledby="suggestions-title"
        className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-10"
        id="suggestions"
      >
        <Suspense fallback={<SuggestionsFallback />}>
          <AnimeSuggestions />
        </Suspense>
      </section>
      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-section mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-9 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:pb-28 md:pt-14 lg:px-10"
    >
      <div className="relative z-10">
        <p className="eyebrow">
          <span aria-hidden="true" className="eyebrow-line" />
          UN AUTRE MONDE VOUS ATTEND
        </p>
        <h1
          className="mt-7 max-w-2xl text-[clamp(3.2rem,8vw,6.6rem)] font-semibold leading-[0.96] tracking-[-0.075em] text-white"
          id="hero-title"
        >
          Les grandes
          <br />
          histoires
          <br />
          <span className="text-accent">commencent ici.</span>
        </h1>
        <p className="mt-7 max-w-lg text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
          Trouvez votre prochain anime parmi les tendances et les univers qui
          vous ressemblent.
        </p>

        <AnimeSearchForm />

        <p className="mt-4 text-xs leading-5 text-white/50">
          Des classiques aux nouvelles sorties, laissez-vous surprendre.
        </p>
      </div>

      <div className="hero-art">
        <Image
          alt="Anya Forger, personnage aux cheveux rose poudré"
          className="hero-art-image"
          fill
          loading="eager"
          sizes="(max-width: 767px) 90vw, 45vw"
          src={ANYA_PORTRAIT_URL}
          unoptimized
        />
        <div aria-hidden="true" className="hero-art-shade" />
        <div className="hero-art-content">
          <div className="flex items-center justify-between">
            <span className="art-kicker">ANYA FORGER</span>
            <span aria-hidden="true" className="art-index">
              01 / 06
            </span>
          </div>
          <div>
            <span className="art-kicker text-white/55">UNE HISTOIRE À VIVRE</span>
            <p className="mt-2 max-w-sm text-2xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              Des émotions qui restent.
            </p>
          </div>
        </div>
        <span aria-hidden="true" className="art-accent" />
      </div>
    </section>
  );
}

function SuggestionsFallback() {
  return (
    <div aria-busy="true">
      <div className="mb-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-line" />
            À L’AFFICHE
          </p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl"
            id="suggestions-title"
          >
            Des mondes à explorer
          </h2>
        </div>
        <p className="text-sm text-white/60" role="status">
          Chargement des suggestions…
        </p>
      </div>
      <div
        aria-hidden="true"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div className="anime-poster opacity-40" key={index} />
        ))}
      </div>
    </div>
  );
}

async function AnimeSuggestions() {
  const result = await getTrendingAnime();

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-line" />
            À L’AFFICHE
          </p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl"
            id="suggestions-title"
          >
            Des mondes à explorer
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-white/60">
          Des affiches et des tendances issues du catalogue AniList.
        </p>
      </div>

      {!result.ok ? (
        <div className="status-panel" role="alert">
          <div>
            <p className="text-sm font-semibold text-white">
              Les suggestions ne sont pas disponibles pour le moment.
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              La connexion au catalogue a échoué. Réessayez dans quelques
              instants.
            </p>
          </div>
          <Link className="retry-link" href="/catalogue">
            Ouvrir le catalogue <span aria-hidden="true">↗</span>
          </Link>
        </div>
      ) : result.items.length === 0 ? (
        <div className="status-panel" role="status">
          <p className="text-sm text-white/60">
            Aucune tendance n’est disponible pour le moment.
          </p>
          <Link className="retry-link" href="/catalogue">
            Ouvrir le catalogue <span aria-hidden="true">↗</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6">
            {result.items.map((anime, index) => (
              <AnimeCard
                anime={anime}
                eagerImage={index === 0}
                key={anime.id}
                position={index + 1}
              />
            ))}
          </div>
          <Link
            className="catalog-more-link"
            href="/catalogue"
          >
            Voir tout le catalogue <span aria-hidden="true">→</span>
          </Link>
        </>
      )}
    </>
  );
}
