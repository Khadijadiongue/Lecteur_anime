import { isAniListCoverUrl, type AnimeSummary } from "@/lib/anime";

export const FAVORITES_STORAGE_KEY = "sama-anime:favorites:v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseFavorite(value: unknown): AnimeSummary {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    !Number.isInteger(value.id) ||
    value.id <= 0 ||
    typeof value.title !== "string" ||
    value.title.length === 0 ||
    (value.englishTitle !== null && typeof value.englishTitle !== "string") ||
    (value.imageUrl !== null && !isAniListCoverUrl(value.imageUrl)) ||
    (value.score !== null &&
      (typeof value.score !== "number" ||
        !Number.isFinite(value.score) ||
        value.score < 0 ||
        value.score > 10)) ||
    !Array.isArray(value.genres) ||
    !value.genres.every((genre) => typeof genre === "string")
  ) {
    throw new Error("Un favori enregistré est invalide.");
  }

  return {
    id: value.id,
    title: value.title,
    englishTitle: value.englishTitle,
    imageUrl: value.imageUrl,
    score: value.score,
    genres: value.genres,
  };
}

export function parseFavorites(value: unknown): AnimeSummary[] {
  if (!Array.isArray(value)) {
    throw new Error("La liste des favoris enregistrée est invalide.");
  }

  const uniqueFavorites = new Map<number, AnimeSummary>();
  for (const candidate of value) {
    const favorite = parseFavorite(candidate);
    uniqueFavorites.set(favorite.id, favorite);
  }

  return [...uniqueFavorites.values()];
}
