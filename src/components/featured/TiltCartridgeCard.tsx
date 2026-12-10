"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Check, Clock, ShareNetwork } from "@phosphor-icons/react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  resolveGameLaunchHref,
  type GameEntry,
} from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { cn } from "@/lib/cn";
import { formatSlotNumber } from "@/lib/stats";

interface TiltCartridgeCardProps {
  game: GameEntry;
  locale: Locale;
  dict: Dictionary;
  large?: boolean;
  priority?: boolean;
  className?: string;
}

export function TiltCartridgeCard({
  game,
  locale,
  dict,
  large = false,
  priority = false,
  className,
}: TiltCartridgeCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const { playHoverTick, playClick } = useSoundEngine();
  const [copied, setCopied] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(255, 176, 0, 0.16), transparent 65%)`;

  const launchHref = resolveGameLaunchHref(game, locale);
  const sharePath = `/${locale}/play/${game.slug}`;
  const slotStr = formatSlotNumber(game.number);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * 11);
    rawRotateX.set((0.5 - py) * 11);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const handleCopyShare = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    playClick();
    try {
      const fullUrl = `${window.location.origin}${sharePath}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: navigate to share landing page
      router.push(sharePath);
    }
  };

  return (
    <div style={{ perspective: 1000 }} className={cn("h-full", className)}>
      <motion.article
        ref={cardRef}
        data-cursor="play"
        onMouseEnter={playHoverTick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-panel transition-colors duration-200 hover:border-amber-coin/55"
      >
        {/* Dynamic amber specular highlight following pointer */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glareBg }}
          />
        )}

        {/* Top cartridge physical rail: stamped slot number + genres + share */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-panel-elevated/80 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-amber-coin px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-void">
              NO. {slotStr}
            </span>
            {game.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-void/70 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
              >
                {dict.tags[tag]}
              </span>
            ))}
          </div>

          <div data-cursor="default" className="flex items-center gap-1.5">
            <Link
              href={sharePath}
              onClick={playClick}
              className="rounded-md border border-white/10 bg-void/70 px-2 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-amber-coin/45 hover:text-ink"
            >
              {dict.featured.detailBadge}
            </Link>
            <button
              type="button"
              onClick={handleCopyShare}
              aria-label={dict.featured.shareCard}
              title={copied ? dict.featured.copied : dict.featured.shareCard}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-void/70 text-ink-secondary transition-colors hover:border-amber-coin/45 hover:text-amber-coin"
            >
              {copied ? <Check size={14} weight="bold" className="text-amber-coin" /> : <ShareNetwork size={14} weight="bold" />}
            </button>
          </div>
        </div>

        {/* Full-card primary external play link (Route A) */}
        <a
          href={launchHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={playClick}
          className="relative z-10 flex flex-1 flex-col focus-visible:outline-none"
        >
          {/* Clean recessed artwork window (no overlays pasted over art) */}
          <div
            className={cn(
              "relative w-full overflow-hidden border-b border-white/10 bg-void",
              large ? "aspect-[16/10] flex-1 min-h-[220px]" : "aspect-[16/10]"
            )}
          >
            <Image
              src={game.cover}
              alt={game.coverAlt[locale]}
              fill
              priority={priority}
              sizes={large ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 35vw"}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="arcade-scanlines pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-75"
            />
          </div>

          {/* Cartridge bottom info deck */}
          <div className="flex flex-col justify-between gap-4 p-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3
                  className={cn(
                    "font-bold tracking-tight text-ink transition-colors group-hover:text-amber-coin",
                    large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
                  )}
                >
                  {game.title[locale]}
                </h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-coin/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-coin transition-colors group-hover:bg-amber-coin group-hover:text-void">
                  <span>{dict.featured.playNow}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                {game.tagline[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} weight="bold" className="text-amber-coin/80" />
                <span>
                  {game.hoursSpent} {dict.backstage.hoursUnit}
                </span>
              </span>
              <span className="truncate">{game.aiTools.slice(0, 3).join(" / ")}</span>
            </div>
          </div>
        </a>
      </motion.article>
    </div>
  );
}
