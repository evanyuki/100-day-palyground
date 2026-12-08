"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, DiceFive } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/data/site";
import {
  createAsciiFire,
  type AsciiFireInstance,
} from "@/components/hero/asciiFireEngine";
import { MagneticButton } from "@/components/hero/MagneticButton";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { launchRandomGame } from "@/lib/random-launch";
import { formatSlotNumber } from "@/lib/stats";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  unlockedCount: number;
  totalGames: number;
}

const MIN_HEAT = 20;
const MAX_HEAT = 100;
const INITIAL_HEAT = 64;

export function HeroSection({
  locale,
  dict,
  unlockedCount,
  totalGames,
}: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const { playCoinUnlock, playClick, playHoverTick } = useSoundEngine();

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fireRef = useRef<AsciiFireInstance | null>(null);

  const [heat, setHeat] = useState(INITIAL_HEAT);

  const share = (heat - MIN_HEAT) / (MAX_HEAT - MIN_HEAT);
  const unlockedStr = formatSlotNumber(unlockedCount);
  const lockedCount = Math.max(0, totalGames - unlockedCount);
  const progressLine = dict.hero.progressLine
    .replace("{unlocked}", String(unlockedCount))
    .replace("{locked}", String(lockedCount));

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const initialShare = (INITIAL_HEAT - MIN_HEAT) / (MAX_HEAT - MIN_HEAT);
    const fire = createAsciiFire(section, content, initialShare);
    fireRef.current = fire;

    return () => {
      fire?.destroy();
      fireRef.current = null;
    };
  }, []);

  useEffect(() => {
    fireRef.current?.setBurn(share);
  }, [share]);

  const handleRandomDrop = () => {
    playCoinUnlock();
    fireRef.current?.stokeCenter(1.1);
    launchRandomGame(locale);
  };

  const handleScrollToVault = () => {
    playClick();
    const target = document.getElementById("vault");
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  const handleHeatChange = (nextVal: number) => {
    setHeat(nextVal);
    playHoverTick();
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[clamp(640px,90dvh,860px)] w-full flex-col justify-start overflow-hidden bg-void px-4 pb-[clamp(11rem,28vh,18rem)] pt-24 text-ink sm:px-6 sm:pt-28 lg:px-8 lg:pt-36"
    >
      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
      >
        {/* Left editorial manifesto column */}
        <div className="max-w-[38rem] xl:max-w-[44rem] [text-shadow:0_0_28px_rgba(9,11,16,0.92)]">
          <h1 className="animate-arcade-rise text-4xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl xl:text-[3.5rem]">
            <span className="block">{dict.hero.headlineLine1}</span>
            <span className="mt-1.5 block text-amber-coin">
              {dict.hero.headlineLine2}
            </span>
          </h1>

          <p
            style={{ animationDelay: "70ms" }}
            className="animate-arcade-rise mt-5 max-w-[38ch] text-pretty text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            {dict.hero.subtext}
          </p>

          <div
            style={{ animationDelay: "130ms" }}
            className="animate-arcade-rise mt-8 flex flex-wrap items-center gap-5 sm:gap-6"
          >
            <MagneticButton onClick={handleRandomDrop}>
              <DiceFive size={19} weight="bold" />
              <span>{dict.hero.primaryCta}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={handleScrollToVault}
              className="group inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-2 text-sm font-semibold text-ink-secondary transition-colors duration-200 hover:text-amber-coin sm:text-base"
            >
              <span>{dict.hero.secondaryCta}</span>
              <ArrowRight
                size={17}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>

        {/* Right giant collection counter + interactive ASCII fire overclock slider */}
        <div
          style={{ animationDelay: "160ms" }}
          className="animate-arcade-rise w-full max-w-[25rem] [text-shadow:0_0_28px_rgba(9,11,16,0.92)]"
        >
          <p
            aria-label={`${dict.hero.slotPrefix} ${unlockedStr} / ${totalGames}`}
            className="flex items-baseline gap-3"
          >
            <span className="font-mono text-[clamp(4.75rem,10vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.06em] tabular-nums text-ink">
              {unlockedStr}
            </span>
            <span className="font-mono text-lg font-semibold text-amber-coin sm:text-xl">
              / {totalGames}
            </span>
          </p>

          <p className="mt-3 font-mono text-xs text-ink-secondary sm:text-sm">
            {progressLine}
          </p>

          <label className="mt-6 block">
            <span className="flex items-baseline justify-between text-sm">
              <span className="text-ink-secondary">{dict.hero.overclockLabel}</span>
              <span className="font-mono font-semibold tabular-nums text-amber-coin">
                {heat}%
              </span>
            </span>
            <input
              type="range"
              min={MIN_HEAT}
              max={MAX_HEAT}
              step={2}
              value={heat}
              onChange={(event) => handleHeatChange(Number(event.target.value))}
              aria-valuetext={`${heat}%`}
              style={{
                background: `linear-gradient(to right, #ff5a17 0%, #ffb000 ${share * 100}%, rgba(255,255,255,0.16) ${share * 100}%)`,
              }}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-amber-coin [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-coin [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,176,0,0.6)]"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
