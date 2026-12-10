"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Crown,
  GameController,
  LockKey,
  ShareNetwork,
  Sparkle,
} from "@phosphor-icons/react";
import { resolveGameLaunchHref, type GameEntry } from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { ArcadeMysteryCube } from "@/components/vault/ArcadeMysteryCube";
import { cn } from "@/lib/cn";
import { formatSlotNumber } from "@/lib/stats";
import {
  buildQuarterTiles,
  type MilestoneTier,
  type VaultPhase,
} from "@/lib/vault-layout";

interface VaultGridProps {
  phases: readonly VaultPhase[];
  gamesBySlot: ReadonlyMap<number, GameEntry>;
  locale: Locale;
  dict: Dictionary;
  compact?: boolean;
  onProgressBoxClick?: () => void;
}

export function VaultGrid({
  phases,
  gamesBySlot,
  locale,
  dict,
  compact = false,
  onProgressBoxClick,
}: VaultGridProps) {
  const router = useRouter();
  const { playHoverTick, playClick, playLocked } = useSoundEngine();

  const [shakingSlot, setShakingSlot] = useState<{ slot: number; seq: number } | null>(null);
  const [lockedBannerSlot, setLockedBannerSlot] = useState<number | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const bannerTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) {
        window.clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);

  const handleLockedClick = (slot: number) => {
    playLocked();
    setShakingSlot((prev) => ({ slot, seq: (prev?.seq ?? 0) + 1 }));
    setLockedBannerSlot(slot);

    if (bannerTimerRef.current) {
      window.clearTimeout(bannerTimerRef.current);
    }
    bannerTimerRef.current = window.setTimeout(() => {
      setLockedBannerSlot(null);
    }, 3000);
  };

  const handleCopyShare = async (e: MouseEvent<HTMLButtonElement>, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    playClick();
    const path = `/${locale}/play/${slug}`;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}`);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 1700);
    } catch {
      router.push(path);
    }
  };

  const getLockedCaption = (tier: MilestoneTier) => {
    if (tier === "finale") return dict.vault.finaleLabel;
    if (tier === "halfway") return dict.vault.halfwayLabel;
    if (tier === "milestone") return dict.vault.milestoneLabel;
    return dict.vault.lockedLabel;
  };

  const unlockedCount = gamesBySlot.size;
  const totalGames = SITE_CONFIG.totalGames;
  const lockedCount = Math.max(0, totalGames - unlockedCount);
  const progressPct = Math.max(2, Math.min(100, Math.round((unlockedCount / totalGames) * 100)));

  return (
    <div className="space-y-4">
      {phases.map((phase) => {
        const tiles = buildQuarterTiles(phase);
        const includeProgressCard = phase.id === "q1";

        return (
          <div
            key={phase.id}
            className={cn(
              "grid grid-cols-2 gap-3 lg:grid-cols-6",
              compact ? "lg:auto-rows-[120px]" : "lg:auto-rows-[136px]"
            )}
          >
            {/* Live Collection Progress + Mystery Cube header cell in Quarter 1 */}
            {includeProgressCard && (
              <div
                onClick={onProgressBoxClick}
                role={onProgressBoxClick ? "button" : undefined}
                tabIndex={onProgressBoxClick ? 0 : undefined}
                onKeyDown={
                  onProgressBoxClick
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onProgressBoxClick();
                        }
                      }
                    : undefined
                }
                className={cn(
                  "col-span-2 flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-amber-coin/30 bg-gradient-to-r from-panel-elevated via-panel to-void px-5 py-4 lg:col-span-3",
                  onProgressBoxClick &&
                    "cursor-pointer transition-colors hover:border-amber-coin/65"
                )}
              >
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate font-mono text-xs font-semibold transition-colors",
                      lockedBannerSlot !== null ? "text-amber-coin" : "text-ink-secondary"
                    )}
                  >
                    {lockedBannerSlot !== null
                      ? `${dict.vault.lockedFeedbackPrefix} ${formatSlotNumber(lockedBannerSlot)} ${dict.vault.lockedFeedbackSuffix}`
                      : dict.vault.progressBanner.replace("{locked}", String(lockedCount))}
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-1.5 font-mono text-2xl font-bold tabular-nums text-ink sm:text-3xl">
                    <span>{formatSlotNumber(unlockedCount)}</span>
                    <span className="text-sm font-semibold text-ink-muted">
                      / {totalGames}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#ff5a17] to-amber-coin"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="shrink-0">
                  <ArcadeMysteryCube size="sm" />
                </div>
              </div>
            )}

            {/* Slot 1..100 Cartridge & Locked Vault Bays */}
            {tiles.map((tile) => {
              const game = gamesBySlot.get(tile.slot);
              const slotStr = formatSlotNumber(tile.slot);
              const isShaking = shakingSlot?.slot === tile.slot;
              const isBossCorner = tile.slot === 50 || tile.slot === 75 || tile.slot === 100;

              if (game) {
                const launchHref = resolveGameLaunchHref(game, locale);
                const sharePath = `/${locale}/play/${game.slug}`;
                const isCopied = copiedSlug === game.slug;

                return (
                  <article
                    key={tile.slot}
                    data-cursor="play"
                    onMouseEnter={playHoverTick}
                    className={cn(
                      tile.spanClass,
                      "group relative flex min-h-[126px] flex-col overflow-hidden rounded-xl border border-amber-coin/50 bg-void transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-coin hover:shadow-[0_10px_28px_rgba(255,176,0,0.16)] lg:min-h-0"
                    )}
                  >
                    {/* Top Cartridge Stamp Bar */}
                    <div className="relative z-10 flex items-center justify-between gap-1 border-b border-white/10 bg-panel-elevated/90 px-2.5 py-1.5">
                      <span className="font-mono text-xs font-bold tracking-wider text-amber-coin">
                        {slotStr}
                      </span>

                      <div data-cursor="default" className="flex items-center gap-1">
                        <Link
                          href={sharePath}
                          onClick={playClick}
                          title={dict.featured.shareCard}
                          className="rounded px-1 py-0.5 font-mono text-[10px] text-ink-secondary transition-colors hover:bg-white/10 hover:text-ink"
                        >
                          {dict.featured.detailBadge}
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => handleCopyShare(e, game.slug)}
                          aria-label={dict.featured.shareCard}
                          className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded text-ink-secondary transition-colors hover:bg-white/10 hover:text-amber-coin"
                        >
                          {isCopied ? (
                            <Check size={12} weight="bold" className="text-amber-coin" />
                          ) : (
                            <ShareNetwork size={12} weight="bold" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Playable Cartridge Body (Direct New-Tab Launch) */}
                    <a
                      href={launchHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      className={cn(
                        "relative flex flex-1 flex-col justify-between focus-visible:outline-none",
                        compact ? "p-2" : "p-2.5"
                      )}
                    >
                      <div
                        className={cn(
                          "relative mb-1.5 w-full flex-1 overflow-hidden rounded-md border border-white/10 bg-panel",
                          compact ? "min-h-[36px]" : "min-h-[46px]"
                        )}
                      >
                        <Image
                          src={game.cover}
                          alt={game.coverAlt[locale]}
                          fill
                          sizes="(max-width: 1024px) 50vw, 18vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="arcade-scanlines pointer-events-none absolute inset-0 opacity-45"
                        />
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-1.5">
                        <h3 className="truncate text-xs font-bold leading-tight text-ink transition-colors group-hover:text-amber-coin">
                          {game.title[locale]}
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-amber-coin/15 px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-amber-coin transition-colors group-hover:bg-amber-coin group-hover:text-void">
                          {dict.vault.playBadge}
                          <ArrowUpRight size={10} weight="bold" />
                        </span>
                      </div>
                    </a>
                  </article>
                );
              }

              // Locked Bay (NO. 02 ~ 100) with horizontal shake + amber padlock feedback
              return (
                <button
                  key={isShaking ? `${tile.slot}-${shakingSlot.seq}` : tile.slot}
                  type="button"
                  onMouseEnter={playHoverTick}
                  onClick={() => handleLockedClick(tile.slot)}
                  aria-label={`NO. ${slotStr} ${getLockedCaption(tile.milestoneTier)}`}
                  className={cn(
                    tile.spanClass,
                    "vault-sealed-pattern group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border text-left transition-colors",
                    isBossCorner ? "min-h-[168px] p-5 lg:min-h-0" : "min-h-[96px] p-3 lg:min-h-0",
                    tile.slot === 100
                      ? "border-amber-coin/30 bg-gradient-to-br from-[#1b1f2e] via-[#141724] to-[#0f111a] hover:border-amber-coin/55"
                      : tile.milestoneTier !== "none"
                        ? "border-white/14 bg-[#1a1f2d] hover:border-amber-coin/35"
                        : "border-white/8 bg-locked hover:border-white/18",
                    isShaking && "animate-locked-shake border-amber-coin/65"
                  )}
                >
                  {/* Ambient radial aura for #100 / #50 Boss bays */}
                  {isBossCorner && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0",
                        tile.slot === 100
                          ? "bg-[radial-gradient(circle_at_50%_45%,rgba(255,176,0,0.16),transparent_68%)]"
                          : "bg-[radial-gradient(circle_at_50%_45%,rgba(255,176,0,0.08),transparent_68%)]"
                      )}
                    />
                  )}

                  {isBossCorner ? (
                    <>
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-coin/80">
                          {tile.slot === 100 ? (
                            <Crown size={14} weight="duotone" />
                          ) : (
                            <Sparkle size={14} weight="duotone" />
                          )}
                          <span>{getLockedCaption(tile.milestoneTier)}</span>
                        </span>
                        <LockKey
                          size={16}
                          weight="bold"
                          className={cn(
                            "transition-colors",
                            isShaking ? "text-amber-coin" : "text-ink-muted group-hover:text-ink-secondary"
                          )}
                        />
                      </div>

                      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2 text-center">
                        <span className="font-mono text-5xl font-bold tracking-tight text-ink/75 sm:text-6xl">
                          {tile.slot}
                        </span>
                        <span className="mt-1 font-mono text-xs text-ink-muted">
                          NO. {slotStr}
                        </span>
                      </div>

                      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                        <span>{dict.vault.lockedLabel}</span>
                        <GameController size={14} weight="bold" className="opacity-50" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "font-mono font-bold tabular-nums leading-none",
                            tile.milestoneTier !== "none"
                              ? "text-xl text-ink/80"
                              : "text-lg text-ink-secondary/80"
                          )}
                        >
                          {slotStr}
                        </span>

                        {tile.milestoneTier !== "none" && (
                          <span className="rounded bg-amber-coin/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-coin/85">
                            {dict.vault.milestoneLabel}
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 mt-auto flex items-end justify-between gap-2 pt-3">
                        <span className="font-mono text-[11px] text-ink-muted">
                          {getLockedCaption(tile.milestoneTier)}
                        </span>
                        <LockKey
                          size={14}
                          weight="bold"
                          className={cn(
                            "shrink-0 transition-colors",
                            isShaking
                              ? "text-amber-coin"
                              : "text-ink-muted/80 group-hover:text-ink-secondary"
                          )}
                        />
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
