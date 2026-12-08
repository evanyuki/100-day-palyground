"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  Check,
  Clock,
  Copy,
  GameController,
  Sparkle,
  Wrench,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import type { GameEntry } from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { cn } from "@/lib/cn";
import { formatSlotNumber } from "@/lib/stats";

interface PlayHeroShowcaseProps {
  game: GameEntry;
  locale: Locale;
  dict: Dictionary;
  launchHref: string;
}

/**
 * Concave inverted-corner fillet adapted from Hero12.
 * Extends 6 viewBox units along the straight back edges so fractional DPI scaling
 * never produces a 1px hairline seam against the bg-void stepped cutout tabs.
 */
function ConcaveCorner({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={cn(
        "pointer-events-none overflow-visible rotate-180 text-void",
        className
      )}
    >
      <path
        d="M0 200C155.996 199.961 200.029 156.308 200 0H206V206H0V200Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlayHeroShowcase({
  game,
  locale,
  dict,
  launchHref,
}: PlayHeroShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const { playCoinUnlock, playClick, playHoverTick } = useSoundEngine();
  const [copied, setCopied] = useState(false);

  const slotStr = formatSlotNumber(game.number);
  const creditName = game.credit?.name ?? SITE_CONFIG.creator.handle;
  const creditUrl = game.credit?.url ?? SITE_CONFIG.creator.xProfileUrl;

  const handleCopy = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const renderShareCta = (delayMs: number, mobile = false) => {
    const shapeClass = mobile ? "rounded-full px-4 py-2.5" : "rounded-2xl px-5 py-3";

    return (
      <motion.button
        type="button"
        onMouseEnter={playHoverTick}
        onClick={handleCopy}
        style={{ animationDelay: `${delayMs}ms` }}
        className={cn(
          "animate-arcade-rise inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border border-white/16 bg-void/80 text-sm font-semibold text-ink shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-amber-coin/60 hover:text-amber-coin",
          shapeClass
        )}
        whileHover={reduceMotion ? undefined : { scale: 1.03 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.2 }}
      >
        {copied ? (
          <Check size={16} weight="bold" className="text-amber-coin" aria-hidden="true" />
        ) : (
          <Copy size={16} weight="bold" className="text-amber-coin" aria-hidden="true" />
        )}
        <span>{copied ? dict.playPage.copiedLink : dict.playPage.copyShareLink}</span>
        <ArrowRight size={15} weight="bold" aria-hidden="true" />
      </motion.button>
    );
  };

  return (
    <div className="relative mt-4 flex min-h-[580px] w-full flex-col justify-between lg:min-h-[620px] xl:min-h-[650px]">
      {/* Layer 0: Full-bleed rounded artwork stage */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl bg-panel-elevated">
        <Image
          src={game.cover}
          alt={game.coverAlt[locale]}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="object-cover object-center"
        />

        {/* Subtle luminous studio surface veil so the bg-void stepped cutouts read crisply on dark covers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-white/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_85%_at_30%_36%,rgba(255,176,0,0.08)_0%,rgba(22,29,45,0.22)_56%,rgba(9,11,16,0.58)_100%)]"
        />
        <div
          aria-hidden="true"
          className="arcade-scanlines pointer-events-none absolute inset-0 opacity-40"
        />
      </div>

      {/* Layer 1: Top Row — Stepped Inverted-Corner Cutout (Left) + Floating Share CTA (Desktop Right) */}
      <div className="relative z-10 flex items-start justify-between gap-6">
        <div className="pointer-events-none -ml-px -mt-px flex max-w-[90%] flex-col items-start sm:max-w-2xl">
          {/* Cutout Tab 1: Genre tags + Display Title */}
          <div className="pointer-events-auto relative w-fit min-w-[248px] rounded-br-[24px] bg-void pb-3.5 pl-1 pr-6 pt-1 sm:min-w-[330px] sm:rounded-br-[28px] sm:pb-4 sm:pl-2 sm:pr-9 lg:min-w-[390px] lg:rounded-br-[32px] lg:pr-10">
            <div className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-2.5 sm:gap-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/12 bg-panel px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary"
                >
                  {dict.tags[tag]}
                </span>
              ))}
              {game.isSample && (
                <span className="rounded-md border border-amber-coin/35 bg-amber-coin/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-coin">
                  {dict.featured.sampleTag}
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold leading-[1.1] tracking-tight text-ink sm:whitespace-nowrap sm:text-4xl lg:text-5xl">
              {game.title[locale]}
            </h1>

            {/* Concave fillet connecting Tab 1 right edge to top edge of stage */}
            <ConcaveCorner className="absolute left-full top-0 h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
          </div>

          {/* Cutout Tab 2: Stepped Cartridge Number */}
          <div className="pointer-events-auto relative -mt-px flex min-h-[52px] w-fit items-center rounded-br-[24px] bg-void pb-3.5 pl-1 pr-6 pt-1.5 sm:min-h-[60px] sm:rounded-br-[28px] sm:pb-4 sm:pl-2 sm:pr-7 sm:pt-2 lg:min-h-[68px] lg:rounded-br-[32px] lg:pr-8">
            <div className="flex items-baseline gap-2 whitespace-nowrap font-mono leading-none">
              <span className="text-2xl font-bold tracking-tight text-amber-coin sm:text-3xl lg:text-[2.5rem]">
                NO. {slotStr}
              </span>
              <span className="text-sm font-semibold text-ink-muted sm:text-base lg:text-lg">
                / {SITE_CONFIG.totalGames}
              </span>
            </div>

            {/* Concave fillet connecting Tab 2 right edge to Tab 1 bottom edge */}
            <ConcaveCorner className="absolute left-full top-0 h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />

            {/* Concave fillet connecting Tab 2 bottom edge to stage left edge */}
            <ConcaveCorner className="absolute left-0 top-full h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
          </div>

          {/* Mobile Share CTA (mirrors Hero12 mobile placement) */}
          <div className="pointer-events-auto ml-4 mt-5 lg:hidden">
            {renderShareCta(60, true)}
          </div>
        </div>

        {/* Desktop Top-Right Floating Share CTA (mirrors Hero12 top-right button) */}
        <div className="hidden shrink-0 pr-6 pt-6 lg:block lg:pr-8 lg:pt-8">
          {renderShareCta(80)}
        </div>
      </div>

      {/* Layer 2: Bottom-Right Compact Floating Telemetry, Story & External Launch Card */}
      <div className="relative z-20 mt-auto flex w-full justify-end p-3.5 pt-20 sm:p-5 sm:pt-28 lg:p-6 lg:pt-8">
        <div
          style={{ animationDelay: "120ms" }}
          className="animate-arcade-rise w-full rounded-2xl border border-white/12 bg-void/92 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.68)] backdrop-blur-md lg:w-84"
        >
          {/* Inset Top Panel: Tight 2x2 Telemetry & Credit Grid */}
          <dl className="grid grid-cols-2 rounded-xl border border-white/8 bg-panel/90 text-xs">
            <div className="p-2.5">
              <dt className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                <Clock size={12} weight="bold" className="text-amber-coin" aria-hidden="true" />
                <span>{dict.playPage.hoursLabel}</span>
              </dt>
              <dd className="mt-1 font-mono text-[13px] font-bold text-ink">
                {game.hoursSpent} {dict.backstage.hoursUnit}
              </dd>
            </div>

            <div className="border-l border-white/8 p-2.5">
              <dt className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                <CalendarBlank
                  size={12}
                  weight="bold"
                  className="text-amber-coin"
                  aria-hidden="true"
                />
                <span>{dict.playPage.releaseLabel}</span>
              </dt>
              <dd className="mt-1 font-mono text-[13px] font-bold tabular-nums text-ink">
                {game.releaseDate}
              </dd>
            </div>

            <div className="border-t border-white/8 p-2.5">
              <dt className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                <Wrench size={12} weight="bold" className="text-amber-coin" aria-hidden="true" />
                <span>{dict.playPage.toolsLabel}</span>
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1">
                {game.aiTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-white/10 bg-void/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>

            <div className="border-l border-t border-white/8 p-2.5">
              <dt className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                <Sparkle size={12} weight="duotone" className="text-amber-coin" aria-hidden="true" />
                <span>{dict.playPage.creditLabel}</span>
              </dt>
              <dd className="mt-1.5 min-w-0">
                {creditUrl ? (
                  <a
                    href={creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="group/credit inline-flex max-w-full items-center gap-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:text-amber-coin"
                  >
                    <span className="truncate">{creditName}</span>
                    <ArrowUpRight
                      size={11}
                      weight="bold"
                      aria-hidden="true"
                      className="shrink-0 text-amber-coin/80 transition-transform group-hover/credit:translate-x-0.5 group-hover/credit:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <span className="block truncate font-mono text-[11px] font-semibold text-ink">
                    {creditName}
                  </span>
                )}
              </dd>
            </div>
          </dl>

          {/* Middle Narrative Block (compact scale) */}
          <div className="px-2 pt-2.5 pb-1">
            <h2 className="text-sm font-bold leading-snug text-amber-coin">
              {game.tagline[locale]}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {game.description[locale]}
            </p>

            {game.isSample && (
              <p className="mt-2 rounded-lg border border-amber-coin/25 bg-amber-coin/8 px-2.5 py-1.5 text-[11px] leading-relaxed text-ink-secondary">
                {dict.playPage.sampleNotice}
              </p>
            )}
          </div>

          {/* Primary External Launch CTA */}
          <div className="mt-2 px-0.5 pb-0.5">
            <a
              href={launchHref}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHoverTick}
              onClick={playCoinUnlock}
              className="group flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl bg-amber-coin px-3.5 py-2.5 text-[13px] font-bold text-void shadow-[0_10px_28px_rgba(255,176,0,0.28)] transition-all hover:bg-amber-coin-hover active:scale-[0.99]"
            >
              <span className="inline-flex items-center gap-2">
                <GameController size={17} weight="bold" aria-hidden="true" />
                <span>{dict.playPage.launchGame}</span>
              </span>
              <ArrowUpRight
                size={16}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
