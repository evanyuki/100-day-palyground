import {
  GAMES,
  resolveGameLaunchHref,
  type GameEntry,
} from "@/data/games";
import type { Locale } from "@/data/site";

const LAST_PICK_KEY = "arcade_last_random_slug";

export function pickRandomGame(pool: readonly GameEntry[] = GAMES): GameEntry | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  let lastSlug: string | null = null;
  try {
    lastSlug = sessionStorage.getItem(LAST_PICK_KEY);
  } catch {
    // Ignore storage restriction
  }

  const candidates = pool.filter((item) => item.slug !== lastSlug);
  const finalPool = candidates.length > 0 ? candidates : pool;
  const picked = finalPool[Math.floor(Math.random() * finalPool.length)];

  try {
    sessionStorage.setItem(LAST_PICK_KEY, picked.slug);
  } catch {
    // Ignore storage restriction
  }

  return picked;
}

export function launchRandomGame(locale: Locale, pool: readonly GameEntry[] = GAMES): GameEntry | null {
  const picked = pickRandomGame(pool);
  if (!picked) return null;

  const href = resolveGameLaunchHref(picked, locale);
  window.open(href, "_blank", "noopener,noreferrer");
  return picked;
}
