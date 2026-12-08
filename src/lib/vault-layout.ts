export type VaultPhaseId = "all" | "q1" | "q2" | "q3" | "q4";

export interface VaultPhase {
  id: Exclude<VaultPhaseId, "all">;
  startSlot: number;
  endSlot: number;
  label: string;
}

export const VAULT_PHASES: readonly VaultPhase[] = [
  { id: "q1", startSlot: 1, endSlot: 25, label: "01-25" },
  { id: "q2", startSlot: 26, endSlot: 50, label: "26-50" },
  { id: "q3", startSlot: 51, endSlot: 75, label: "51-75" },
  { id: "q4", startSlot: 76, endSlot: 100, label: "76-100" },
] as const;

export type MilestoneTier = "none" | "milestone" | "halfway" | "finale";

export interface VaultTileLayout {
  slot: number;
  milestoneTier: MilestoneTier;
  /**
   * Gap-free grid placement on BOTH 2-col mobile and 6-col desktop while keeping strict 1..100 DOM order:
   * - Mobile (grid-cols-2): every 25-slot wing has 24 single cells (12 exact rows) + 1 full-width col-span-2 finale cell (25/50/75/100)
   * - Desktop (lg:grid-cols-6): 30 cells = 5 exact full rows per wing; 50/75/100 anchor bottom-right 3x2 via lg:col-start-4 lg:row-start-4
   */
  spanClass: string;
}

export function buildQuarterTiles(phase: VaultPhase): VaultTileLayout[] {
  const tiles: VaultTileLayout[] = [];

  for (let slot = phase.startSlot; slot <= phase.endSlot; slot++) {
    let milestoneTier: MilestoneTier = "none";
    let spanClass = "col-span-1";

    if (slot === 10) {
      milestoneTier = "milestone";
      spanClass = "col-span-1 lg:col-span-2";
    } else if (slot === 25) {
      milestoneTier = "milestone";
      spanClass = "col-span-2 lg:col-span-2";
    } else if (slot === 50) {
      milestoneTier = "halfway";
      spanClass = "col-span-2 lg:col-start-4 lg:col-span-3 lg:row-start-4 lg:row-span-2";
    } else if (slot === 75) {
      milestoneTier = "milestone";
      spanClass = "col-span-2 lg:col-start-4 lg:col-span-3 lg:row-start-4 lg:row-span-2";
    } else if (slot === 100) {
      milestoneTier = "finale";
      spanClass = "col-span-2 lg:col-start-4 lg:col-span-3 lg:row-start-4 lg:row-span-2";
    }

    tiles.push({ slot, milestoneTier, spanClass });
  }

  return tiles;
}

export function getMilestoneTier(slot: number): MilestoneTier {
  if (slot === 100) return "finale";
  if (slot === 50) return "halfway";
  if (slot === 10 || slot === 25 || slot === 75) return "milestone";
  return "none";
}
