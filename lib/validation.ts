import { COUNTRIES, GAMES, PLATFORMS } from "./catalog.ts";

const RESERVED = ["admin", "moderator", "support", "gaminghub", "system"];

export const isEmail = (v: string) => v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const isStrongPassword = (v: string) =>
  v.length >= 8 && v.length <= 72 && /\p{L}/u.test(v) && /\d/.test(v);

export const normalizeUsername = (v: string) => v.trim().toLowerCase();

export const isUsername = (v: string) => /^[a-z0-9_]{3,20}$/.test(v) && !RESERVED.includes(v);

/** Only allow redirects to paths on this site. */
export const safeNext = (v: string | null) =>
  v && v.startsWith("/") && !v.startsWith("//") && !/[\\\t\r\n]/.test(v) ? v : "/";

export type ProfileInput = {
  username: string;
  display_name: string;
  bio: string;
  favorite_games: string[];
  platforms: string[];
  country: string | null;
  avatar_path: string | null;
  cover_path: string | null;
};

export type ProfileError = "username" | "displayName" | "bio" | "choices" | "country" | "file";

export function parseProfile(
  form: FormData,
  userId: string,
): { data: ProfileInput } | { error: ProfileError } {
  const text = (key: string) => String(form.get(key) ?? "").trim();
  const list = (key: string) => [...new Set(form.getAll(key).map(String))];

  const username = normalizeUsername(text("username"));
  if (!isUsername(username)) return { error: "username" };

  const display_name = text("display_name");
  if ([...display_name].length > 40) return { error: "displayName" };

  const bio = text("bio").replace(/\r\n/g, "\n");
  if ([...bio].length > 200) return { error: "bio" };

  const favorite_games = list("favorite_games");
  const platforms = list("platforms");
  if (
    !favorite_games.every((g) => Object.hasOwn(GAMES, g)) ||
    !platforms.every((p) => Object.hasOwn(PLATFORMS, p))
  ) {
    return { error: "choices" };
  }

  const country = text("country") || null;
  if (country && !(COUNTRIES as readonly string[]).includes(country)) return { error: "country" };

  const filePattern = /^[0-9a-f-]{36}\.(jpg|png|webp)$/;
  const paths: (string | null)[] = [];
  for (const key of ["avatar_path", "cover_path"]) {
    const value = text(key) || null;
    if (value) {
      const [folder, file, ...rest] = value.split("/");
      if (folder !== userId || !file || rest.length || !filePattern.test(file)) return { error: "file" };
    }
    paths.push(value);
  }
  const [avatar_path, cover_path] = paths;

  return {
    data: { username, display_name, bio, favorite_games, platforms, country, avatar_path, cover_path },
  };
}
