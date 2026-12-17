import { ANIME_GENRES } from "@/lib/anime";

type AnimeSearchFormProps = {
  query?: string;
  genre?: string;
  showGenre?: boolean;
};

export function AnimeSearchForm({
  query = "",
  genre = "",
  showGenre = false,
}: AnimeSearchFormProps) {
  return (
    <form
      action="/catalogue"
      className="search-form mt-9 flex max-w-xl flex-col gap-2 rounded-md border border-white/10 bg-white/[0.04] p-2 sm:flex-row sm:items-center"
      id="recherche"
      role="search"
    >
      <label className="sr-only" htmlFor="anime-search">
        Rechercher un anime
      </label>
      <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-white/40"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="11"
            cy="11"
            r="7"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
        <input
          autoComplete="off"
          className="h-12 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35 focus-visible:ring-0"
          defaultValue={query}
          id="anime-search"
          maxLength={80}
          name="q"
          placeholder="Un titre, une envie..."
          type="search"
        />
      </div>
      {showGenre ? (
        <div className="flex items-center border-t border-white/10 px-3 sm:border-l sm:border-t-0">
          <label className="sr-only" htmlFor="anime-genre">
            Filtrer par genre
          </label>
          <select
            className="h-12 min-w-0 flex-1 bg-transparent text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-40"
            defaultValue={genre}
            id="anime-genre"
            name="genre"
          >
            <option className="bg-[#171217]" value="">
              Tous les genres
            </option>
            {ANIME_GENRES.map((animeGenre) => (
              <option
                className="bg-[#171217]"
                key={animeGenre}
                value={animeGenre}
              >
                {animeGenre}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <button className="search-button" type="submit">
        Rechercher <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
