export type AnimeSummary = {
  id: number;
  title: string;
  englishTitle: string | null;
  imageUrl: string | null;
  score: number | null;
  genres: string[];
};

export type AnimeTrailer = {
  id: string;
  site: "youtube" | "dailymotion";
};

export type AnimeDetails = AnimeSummary & {
  description: string | null;
  format: string | null;
  status: string | null;
  seasonYear: number | null;
  episodes: number | null;
  duration: number | null;
  trailer: AnimeTrailer | null;
};

export const ANYA_PORTRAIT_URL =
  "https://s4.anilist.co/file/anilistcdn/character/large/b138100-4Li0tWRCa5bQ.png";

export const ANIME_GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
] as const;

const imageHosts = new Set([
  "s1.anilist.co",
  "s2.anilist.co",
  "s3.anilist.co",
  "s4.anilist.co",
]);

export function isAniListCoverUrl(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      imageHosts.has(url.hostname) &&
      url.pathname.startsWith("/file/anilistcdn/media/anime/cover/")
    );
  } catch {
    return false;
  }
}
