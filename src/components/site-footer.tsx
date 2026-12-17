import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-white/10 px-6 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between lg:px-10"
      id="a-propos"
    >
      <p>SAMA ANIME — Des histoires à vivre, un monde à la fois.</p>
      <Link
        className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href="/catalogue"
      >
        Explorer le catalogue <span aria-hidden="true">↗</span>
      </Link>
    </footer>
  );
}
