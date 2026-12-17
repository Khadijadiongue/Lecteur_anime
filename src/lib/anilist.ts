import { isAniListCoverUrl, type AnimeDetails, type AnimeSummary } from "@/lib/anime";

type AnimeListResult =
  | { ok: true; items: AnimeSummary[] }
  | { ok: false };

export type AnimeDetailsResult =
  | { ok: true; anime: AnimeDetails | null }
  | { ok: false };

type GraphQLVariables = Record<
  string,
  string | number | string[] | null
>;

const endpoint = "https://graphql.anilist.co";
const mediaFields = `
  id
  title { romaji english }
  coverImage { extraLarge large }
  averageScore
  genres
`;
const trendingQuery = `
  query {
    Page(perPage: 6) {
      media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
        ${mediaFields}
      }
    }
  }
`;
const catalogQuery = `
  query ($search: String, $genres: [String], $sort: [MediaSort]) {
    Page(page: 1, perPage: 24) {
      media(
        type: ANIME
        search: $search
        genre_in: $genres
        sort: $sort
        isAdult: false
      ) {
        ${mediaFields}
      }
    }
  }
`;
const detailQuery = `
  query ($id: Int!) {
    Media(id: $id, type: ANIME, isAdult: false) {
      ${mediaFields}
      description(asHtml: false)
      format
      status
      seasonYear
      episodes
      duration
      trailer { id site }
    }
  }
`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getGraphQLData(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) {
    throw new Error("La réponse AniList est invalide.");
  }

  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const firstError = payload.errors[0];
    const message =
      isRecord(firstError) && typeof firstError.message === "string"
        ? firstError.message
        : "Erreur GraphQL inconnue.";
    throw new Error(`AniList a retourné une erreur GraphQL : ${message}`);
  }

  if (!isRecord(payload.data)) {
    throw new Error("La réponse AniList ne contient pas de données.");
  }

  return payload.data;
}

function getImageUrl(value: unknown): string | null {
  return isAniListCoverUrl(value) ? value : null;
}

function parseAnimeEntry(entry: unknown): AnimeSummary | null {
  if (
    !isRecord(entry) ||
    typeof entry.id !== "number" ||
    !Number.isInteger(entry.id) ||
    entry.id <= 0
  ) {
    return null;
  }

  const titles = isRecord(entry.title) ? entry.title : null;
  const romaji =
    titles && typeof titles.romaji === "string" ? titles.romaji.trim() : "";
  const english =
    titles && typeof titles.english === "string" ? titles.english.trim() : "";
  const title = romaji || english;
  if (!title) {
    return null;
  }

  const cover = isRecord(entry.coverImage) ? entry.coverImage : null;
  const genres = Array.isArray(entry.genres)
    ? entry.genres.filter((genre): genre is string => typeof genre === "string")
    : [];

  return {
    id: entry.id,
    title,
    englishTitle: english && english !== title ? english : null,
    imageUrl: getImageUrl(cover?.extraLarge) ?? getImageUrl(cover?.large),
    score:
      typeof entry.averageScore === "number"
        ? entry.averageScore / 10
        : null,
    genres,
  };
}

function parseAnimeList(payload: unknown): AnimeSummary[] {
  const data = getGraphQLData(payload);
  const page = isRecord(data.Page) ? data.Page : null;
  if (!page || !Array.isArray(page.media)) {
    throw new Error("La réponse AniList ne contient pas de liste d’anime.");
  }

  return page.media.flatMap((entry): AnimeSummary[] => {
    const anime = parseAnimeEntry(entry);
    return anime ? [anime] : [];
  });
}

function getNullableString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function getDescription(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const description = value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|div)>/gi, "\n\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .trim();

  return description || null;
}

function getPositiveInteger(value: unknown): number | null {
  return typeof value === "number" &&
    Number.isInteger(value) &&
    value > 0
    ? value
    : null;
}

function parseTrailer(value: unknown): AnimeDetails["trailer"] {
  if (!isRecord(value) || typeof value.id !== "string") {
    return null;
  }

  const id = value.id.trim();
  const site = typeof value.site === "string" ? value.site.toLowerCase() : "";
  if (site === "youtube" && /^[A-Za-z0-9_-]+$/.test(id)) {
    return { id, site };
  }
  if (site === "dailymotion" && /^[A-Za-z0-9]+$/.test(id)) {
    return { id, site };
  }

  return null;
}

function parseAnimeDetails(payload: unknown): AnimeDetails | null {
  const data = getGraphQLData(payload);
  if (data.Media === null) {
    return null;
  }
  if (!isRecord(data.Media)) {
    throw new Error("La réponse AniList ne contient pas la fiche demandée.");
  }

  const anime = parseAnimeEntry(data.Media);
  if (!anime) {
    throw new Error("La fiche AniList ne contient pas de titre valide.");
  }

  return {
    ...anime,
    description: getDescription(data.Media.description),
    format: getNullableString(data.Media.format),
    status: getNullableString(data.Media.status),
    seasonYear: getPositiveInteger(data.Media.seasonYear),
    episodes: getPositiveInteger(data.Media.episodes),
    duration: getPositiveInteger(data.Media.duration),
    trailer: parseTrailer(data.Media.trailer),
  };
}

async function requestAniList(
  query: string,
  variables?: GraphQLVariables,
): Promise<unknown> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`AniList a répondu avec le statut ${response.status}.`);
  }

  const payload: unknown = await response.json();
  return payload;
}

async function requestAnimeList(
  query: string,
  variables?: GraphQLVariables,
): Promise<AnimeListResult> {
  try {
    const payload = await requestAniList(query, variables);
    return { ok: true, items: parseAnimeList(payload) };
  } catch (error) {
    console.error("Impossible de charger le catalogue AniList.", error);
    return { ok: false };
  }
}

export function getTrendingAnime(): Promise<AnimeListResult> {
  return requestAnimeList(trendingQuery);
}

export function getAnimeCatalog(
  query: string,
  genre: string,
): Promise<AnimeListResult> {
  return requestAnimeList(catalogQuery, {
    search: query.trim().slice(0, 80) || null,
    genres: genre ? [genre] : null,
    sort: query ? ["SEARCH_MATCH"] : ["TRENDING_DESC"],
  });
}

export async function getAnimeDetails(
  id: number,
): Promise<AnimeDetailsResult> {
  try {
    const payload = await requestAniList(detailQuery, { id });
    return { ok: true, anime: parseAnimeDetails(payload) };
  } catch (error) {
    console.error(`Impossible de charger la fiche AniList ${id}.`, error);
    return { ok: false };
  }
}
