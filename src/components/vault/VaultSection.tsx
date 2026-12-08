"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Gift,
  LockKey,
  Pause,
  Play,
  ShareNetwork,
  X,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { resolveGameLaunchHref, type GameEntry } from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { useVaultModal } from "@/components/interactive/VaultModalProvider";
import {
  PassageGallery,
  type PassageGalleryHandle,
  type PassageGalleryItem,
} from "@/components/vault/PassageGallery";
import { cn } from "@/lib/cn";
import { formatSlotNumber } from "@/lib/stats";

interface VaultSectionProps {
  locale: Locale;
  dict: Dictionary;
  games: readonly GameEntry[];
  totalGames: number;
}

const LOCKED_PLACEHOLDER_SRC = "/games/locked-placeholder.jpg";

export function VaultSection({ locale, dict, games, totalGames }: VaultSectionProps) {
  const reduceMotion = useReducedMotion();
  const { playClick, playCoinUnlock, playLocked } = useSoundEngine();
  const { openWithBox } = useVaultModal();

  const galleryRef = useRef<PassageGalleryHandle>(null);

  const [tunnelPaused, setTunnelPaused] = useState(false);
  const [focusedItem, setFocusedItem] = useState<PassageGalleryItem | null>(null);

  /**
   * Build 3D tunnel items:
   * - Every launched game uses its real cover artwork (unlocked: true)
   * - Unreleased upcoming slots + #100 finale use the armored sealed placeholder cover (unlocked: false)
   */
  const galleryItems: PassageGalleryItem[] = useMemo(() => {
    const unlockedBySlot = new Map<number, GameEntry>();
    for (const g of games) unlockedBySlot.set(g.number, g);

    const items: PassageGalleryItem[] = [];

    for (const game of games.slice(0, 40)) {
      items.push({
        id: `slot-${game.number}-${game.slug}`,
        src: game.cover,
        alt: game.coverAlt[locale],
        title: game.title[locale],
        slot: game.number,
        unlocked: true,
        slug: game.slug,
        playUrl: resolveGameLaunchHref(game, locale),
        tagline: game.tagline[locale],
      });
    }

    const desiredTotal = Math.min(48, Math.max(9, items.length + 7));
    const lockedSlots: number[] = [];
    for (
      let slot = 1;
      slot <= totalGames && items.length + lockedSlots.length < desiredTotal - 1;
      slot++
    ) {
      if (!unlockedBySlot.has(slot)) {
        lockedSlots.push(slot);
      }
    }
    if (!unlockedBySlot.has(totalGames) && !lockedSlots.includes(totalGames)) {
      lockedSlots.push(totalGames);
    }

    for (const slot of lockedSlots) {
      const slotStr = formatSlotNumber(slot);
      items.push({
        id: `locked-slot-${slot}`,
        src: LOCKED_PLACEHOLDER_SRC,
        alt:
          locale === "zh"
            ? `NO. ${slotStr} 未解锁盲盒占位封面`
            : `NO. ${slotStr} sealed mystery game placeholder cover`,
        title: slot === totalGames ? dict.vault.finaleLabel : dict.vault.lockedLabel,
        slot,
        unlocked: false,
      });
    }

    return items;
  }, [games, locale, totalGames, dict]);

  const handleFocusChange = (item: PassageGalleryItem | null) => {
    setFocusedItem(item);
    if (!item) return;
    if (item.unlocked) {
      playClick();
    } else {
      playLocked();
    }
  };

  return (
    <section
      id="vault"
      className="scroll-mt-20 border-t border-white/8 bg-[#0b0e15] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {dict.vault.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {dict.vault.subtitle
                .replace("{unlocked}", String(games.length))
                .replace("{locked}", String(Math.max(0, totalGames - games.length)))}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3.5">
            <span className="font-mono text-xs text-ink-secondary">
              {dict.vault.unlockedCountLabel}:{" "}
              <strong className="text-amber-coin">{games.length}</strong> / {totalGames}
            </span>

            <button
              type="button"
              onClick={() => {
                playCoinUnlock();
                openWithBox();
              }}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-amber-coin px-4 py-2.5 text-xs font-bold text-void shadow-[0_8px_24px_rgba(255,176,0,0.24)] transition-colors hover:bg-amber-coin-hover active:scale-[0.98] sm:text-sm"
            >
              <Gift size={17} weight="bold" />
              <span>{dict.vault.openBoxCta}</span>
            </button>
          </div>
        </motion.div>

        {/* Compact 3D Passage Tunnel */}
        <div className="mt-6 sm:mt-7">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-void">
            <div className="relative h-[500px] w-full sm:h-[580px]">
              <PassageGallery
                ref={galleryRef}
                items={galleryItems}
                colors={["#ff5a17", "#ffb000"]}
                backgroundColor="#090b10"
                lanes={5}
                gap={0.11}
                radius={0.07}
                photoFill={0.38}
                accentFill={0.05}
                lineOpacity={0.12}
                fog={0.95}
                speed={0.52}
                boost={9}
                blur={0.9}
                look={0.9}
                fov={72}
                hover={1}
                focusOnClick
                captions={false}
                wheel={false}
                paused={tunnelPaused}
                seed={100}
                onFocusChange={handleFocusChange}
                className="h-full min-h-0 w-full"
              />

              {/* Focused Cartridge Action Bar (Unlocked Play OR Locked Prompt) */}
              {focusedItem && (
                <div className="pointer-events-none absolute inset-x-3 bottom-4 z-20 flex justify-center sm:inset-x-6 sm:bottom-5">
                  <div className="pointer-events-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-coin/40 bg-panel/95 px-4 py-3 backdrop-blur-md shadow-[0_16px_48px_rgba(0,0,0,0.75)]">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-bold",
                            focusedItem.unlocked
                              ? "bg-amber-coin text-void"
                              : "border border-white/15 bg-locked text-ink-secondary"
                          )}
                        >
                          {!focusedItem.unlocked && <LockKey size={11} weight="bold" />}
                          <span>NO. {formatSlotNumber(focusedItem.slot ?? 1)}</span>
                        </span>
                        <p className="truncate text-sm font-bold text-ink">
                          {focusedItem.title}
                        </p>
                      </div>
                      <p className="mt-1 truncate text-xs text-ink-secondary">
                        {focusedItem.unlocked
                          ? focusedItem.tagline
                          : dict.vault.tunnelLockedDesc}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {focusedItem.unlocked && focusedItem.playUrl ? (
                        <>
                          <a
                            href={focusedItem.playUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={playCoinUnlock}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-coin px-3.5 py-2 text-xs font-bold text-void transition-colors hover:bg-amber-coin-hover"
                          >
                            <span>{dict.featured.playNow}</span>
                            <ArrowUpRight size={14} weight="bold" />
                          </a>
                          {focusedItem.slug && (
                            <Link
                              href={`/${locale}/play/${focusedItem.slug}`}
                              onClick={playClick}
                              aria-label={dict.featured.shareCard}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/14 bg-void text-ink-secondary transition-colors hover:border-amber-coin/50 hover:text-amber-coin"
                            >
                              <ShareNetwork size={14} weight="bold" />
                            </Link>
                          )}
                        </>
                      ) : (
                        <a
                          href={SITE_CONFIG.creator.wishPoolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={playClick}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-coin px-3.5 py-2 text-xs font-bold text-void transition-colors hover:bg-amber-coin-hover"
                        >
                          <span>{dict.featured.wishCta}</span>
                          <ArrowUpRight size={14} weight="bold" />
                        </a>
                      )}

                      <button
                        type="button"
                        aria-label={dict.vault.tunnelCloseFocus}
                        onClick={() => {
                          playClick();
                          galleryRef.current?.close();
                        }}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-void text-ink-secondary transition-colors hover:border-white/30 hover:text-ink"
                      >
                        <X size={14} weight="bold" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Subtle Arcade Tunnel Controls Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-panel px-4 py-3 sm:px-5">
              <p className="font-mono text-xs text-ink-secondary">
                {dict.vault.tunnelHint}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    galleryRef.current?.travel(-3);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 bg-void px-2.5 py-1.5 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:border-amber-coin/45 hover:text-ink"
                >
                  <ArrowLeft size={13} weight="bold" />
                  <span>{dict.vault.tunnelPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    galleryRef.current?.travel(3);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 bg-void px-2.5 py-1.5 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:border-amber-coin/45 hover:text-ink"
                >
                  <span>{dict.vault.tunnelNext}</span>
                  <ArrowRight size={13} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setTunnelPaused((p) => !p);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 bg-void px-2.5 py-1.5 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:border-amber-coin/45 hover:text-amber-coin"
                >
                  {tunnelPaused ? (
                    <>
                      <Play size={13} weight="bold" />
                      <span>{dict.vault.tunnelResume}</span>
                    </>
                  ) : (
                    <>
                      <Pause size={13} weight="bold" />
                      <span>{dict.vault.tunnelPause}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
