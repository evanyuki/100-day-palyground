import { GAMES, type GameEntry, type GameTagKey } from "@/data/games";
import { SITE_CONFIG } from "@/data/site";

export interface CollectionStats {
  latestNumber: number;
  totalGames: number;
  unlockedCount: number;
  lockedCount: number;
  completionPercent: number;
  totalHours: number;
  avgHours: number;
  uniqueTools: string[];
  uniqueTags: GameTagKey[];
}

export function getCollectionStats(games: readonly GameEntry[] = GAMES): CollectionStats {
  const unlockedCount = games.length;
  const latestNumber = games.reduce((max, item) => Math.max(max, item.number), 0);
  const totalGames = SITE_CONFIG.totalGames;
  const lockedCount = Math.max(0, totalGames - unlockedCount);
  const completionPercent = Math.min(100, Math.round((unlockedCount / totalGames) * 100));
  const totalHours = Number(
    games.reduce((sum, item) => sum + item.hoursSpent, 0).toFixed(1)
  );
  const avgHours = unlockedCount > 0 ? Number((totalHours / unlockedCount).toFixed(1)) : 0;

  const toolSet = new Set<string>();
  const tagSet = new Set<GameTagKey>();

  for (const game of games) {
    for (const tool of game.aiTools) toolSet.add(tool);
    for (const tag of game.tags) tagSet.add(tag);
  }

  return {
    latestNumber,
    totalGames,
    unlockedCount,
    lockedCount,
    completionPercent,
    totalHours,
    avgHours,
    uniqueTools: Array.from(toolSet),
    uniqueTags: Array.from(tagSet),
  };
}

export function formatSlotNumber(num: number): string {
  return String(num).padStart(2, "0");
}

/** Smallest vault slot that does not yet have a shipped game. */
export function getNextSealedSlot(
  totalGames: number = SITE_CONFIG.totalGames,
  games: readonly GameEntry[] = GAMES,
): number {
  const taken = new Set(games.map((game) => game.number));
  for (let slot = 1; slot <= totalGames; slot += 1) {
    if (!taken.has(slot)) return slot;
  }
  return totalGames;
}
