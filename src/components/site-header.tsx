import Image from "next/image";
import Link from "next/link";
import { ANYA_PORTRAIT_URL } from "@/lib/anime";

type SiteHeaderProps = {
  activePage?: "catalogue" | "favoris";
};

export function SiteHeader({ activePage }: SiteHeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <Link
        aria-label="Sama Anime, accueil"
        className="flex items-center gap-3"
        href="/"
      >
        <span aria-hidden="true" className="brand-mark">
          <Image
            alt=""
            className="brand-mark-image"
            fill
            sizes="40px"
            src={ANYA_PORTRAIT_URL}
            unoptimized
          />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-[0.22em] text-white">
            SAMA
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.3em] text-white/45">
            ANIME
          </span>
        </span>
      </Link>

      <nav aria-label="Navigation principale" className="flex items-center gap-5 sm:gap-7">
        <Link
          aria-current={activePage === "catalogue" ? "page" : undefined}
          className="nav-link hidden sm:inline-flex"
          href="/catalogue"
        >
          Catalogue
        </Link>
        <Link
          aria-current={activePage === "favoris" ? "page" : undefined}
          className="nav-link"
          href="/favoris"
        >
          Favoris
        </Link>
        <Link className="header-cta" href="/catalogue">
          Explorer <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
