import Link from "next/link";
import { FavoritesCollection } from "@/components/favorites-collection";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function FavoritesPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader activePage="favoris" />
      <section
        aria-labelledby="favorites-title"
        className="mx-auto min-h-[65vh] w-full max-w-7xl px-6 pb-24 pt-10 lg:px-10"
      >
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" className="eyebrow-line" />
              VOTRE SÉLECTION
            </p>
            <h1
              className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl"
              id="favorites-title"
            >
              Vos favoris
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Enregistrés uniquement sur cet appareil, dans votre navigateur.
            </p>
          </div>
          <Link className="retry-link" href="/catalogue">
            Découvrir des anime <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <FavoritesCollection />
      </section>
      <SiteFooter />
    </main>
  );
}
