"use client";

import { useState } from "react";
import { ArrowUpRight, Gift, LockKey, Sparkle } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import type { GameEntry } from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { TiltCartridgeCard } from "@/components/featured/TiltCartridgeCard";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { useVaultModal } from "@/components/interactive/VaultModalProvider";
import { ParticleText } from "@/components/ui/ParticleText";
import { cn } from "@/lib/cn";
import { formatSlotNumber } from "@/lib/stats";

interface FeaturedBentoSectionProps {
  locale: Locale;
  dict: Dictionary;
  featuredGames: readonly GameEntry[];
  unlockedCount: number;
  totalGames: number;
  nextSealedSlot: number;
}

export function FeaturedBentoSection({
  locale,
  dict,
  featuredGames,
  unlockedCount,
  totalGames,
  nextSealedSlot,
}: FeaturedBentoSectionProps) {
  const reduceMotion = useReducedMotion();
  const { playClick, playLocked, playHoverTick } = useSoundEngine();
  const { openWithBox } = useVaultModal();

  const [lockedShakeKey, setLockedShakeKey] = useState(0);
  const [lockedNotice, setLockedNotice] = useState(false);

  const handleLockedTileClick = () => {
    playLocked();
    setLockedShakeKey((k) => k + 1);
    setLockedNotice(true);
    window.setTimeout(() => setLockedNotice(false), 2600);
  };

  const primaryGame = featuredGames[0];
  const slot2Game = featuredGames[1];
  const slot3Game = featuredGames[2];
  const slot4Game = featuredGames[3];

  const lockedCount = Math.max(0, totalGames - unlockedCount);
  const nextSealedLabel = formatSlotNumber(nextSealedSlot);
  const comingSoonTitle = dict.featured.comingSoonTitle.replace("{slot}", nextSealedLabel);
  const progressPct = Math.max(2, Math.min(100, Math.round((unlockedCount / totalGames) * 100)));

  return (
    <section
      id="featured"
      className="scroll-mt-20 border-t border-white/8 bg-void py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <h2 className="sr-only">{dict.featured.title}</h2>
          <ParticleText
            text={dict.featured.title}
            align="left"
            trigger="inView"
            color="#f5f7fb"
            highlightColor="#ffb000"
            particleSize={1.9}
            density={2}
            scatter={110}
            gatherDuration={1150}
            stagger={280}
            pointerRepel={36}
            repelRadius={95}
            idleDrift={0.4}
            fontSize="clamp(2.2rem, 4.2vw, 3.5rem)"
            fontWeight={800}
            className="h-[78px] sm:h-[94px]"
          />
          <p className="mt-2 text-base leading-relaxed text-ink-secondary">
            {dict.featured.subtitle}
          </p>
        </motion.div>

        {/* Strict 4-cell asymmetric Bento (1 large left + 3 right) collapsing cleanly on mobile */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-12 md:grid-rows-[minmax(210px,auto)_minmax(220px,auto)]">
          {/* Cell 1: Large Spotlight (7 cols x 2 rows) */}
          {primaryGame && (
            <div className="md:col-span-7 md:row-span-2">
              <TiltCartridgeCard
                game={primaryGame}
                locale={locale}
                dict={dict}
                large
                priority
              />
            </div>
          )}

          {/* Cell 2: Real Game #2 OR Live 100-Game Collection Progress + Blind Box Opener */}
          <div className="md:col-span-5">
            {slot2Game ? (
              <TiltCartridgeCard game={slot2Game} locale={locale} dict={dict} />
            ) : (
              <button
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClick();
                  openWithBox();
                }}
                className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-amber-coin/30 bg-gradient-to-br from-panel-elevated via-panel to-void p-6 text-left transition-colors hover:border-amber-coin/70 active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-amber-coin">
                      {dict.featured.progressLabel}
                    </p>
                    <div className="mt-2.5 flex items-baseline gap-2 font-mono tabular-nums">
                      <span className="text-3xl font-bold text-ink sm:text-4xl">
                        {formatSlotNumber(unlockedCount)}
                      </span>
                      <span className="text-base font-semibold text-ink-muted">
                        / {totalGames}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-ink-secondary">
                      {dict.featured.sealedRemaining.replace("{locked}", String(lockedCount))}
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#ff5a17] to-amber-coin"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amber-coin/40 bg-amber-coin/15 text-amber-coin transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                    <Gift size={28} weight="duotone" />
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-sm font-semibold text-ink">
                  <span>{dict.featured.openVaultModalCta}</span>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="text-amber-coin transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            )}
          </div>

          {/* Cell 3 + Cell 4 nested 2-col row on right bottom */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-5">
            {/* Cell 3: Real Game #3 OR Sealed No. 02 Lock-Shake Slot */}
            {slot3Game ? (
              <TiltCartridgeCard game={slot3Game} locale={locale} dict={dict} />
            ) : (
              <button
                key={lockedShakeKey}
                type="button"
                onClick={handleLockedTileClick}
                className={cn(
                  "vault-sealed-pattern flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-locked p-5 text-left transition-colors hover:border-white/20",
                  lockedShakeKey > 0 && "animate-locked-shake border-amber-coin/45"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-wider text-ink-muted">
                    NO. {nextSealedLabel}
                  </span>
                  <LockKey
                    size={18}
                    weight="bold"
                    className={cn(
                      "transition-colors",
                      lockedNotice ? "text-amber-coin" : "text-ink-muted"
                    )}
                  />
                </div>

                <div className="mt-5">
                  <h3 className="text-base font-bold text-ink">
                    {comingSoonTitle}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-xs leading-relaxed transition-colors",
                      lockedNotice ? "text-amber-coin" : "text-ink-secondary"
                    )}
                  >
                    {lockedNotice
                      ? dict.featured.comingSoonLockedToast
                      : dict.featured.comingSoonDesc}
                  </p>
                </div>
              </button>
            )}

            {/* Cell 4: Real Game #4 OR X Wish Pool CTA Tile */}
            {slot4Game ? (
              <TiltCartridgeCard game={slot4Game} locale={locale} dict={dict} />
            ) : (
              <a
                href={SITE_CONFIG.creator.wishPoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverTick}
                onClick={playClick}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-panel p-5 transition-colors hover:border-amber-coin/55 hover:bg-panel-elevated"
              >
                <div className="flex items-center justify-between">
                  <Sparkle size={18} weight="duotone" className="text-amber-coin" />
                  <span className="font-mono text-xs text-ink-muted">
                    {SITE_CONFIG.creator.handle}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-bold text-ink">
                    {dict.featured.wishTileTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {dict.featured.wishTileDesc}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-coin">
                  <span>{dict.featured.wishCta}</span>
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
