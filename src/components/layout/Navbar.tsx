"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GameController, SpeakerSlash, Translate } from "@phosphor-icons/react";
import type { Dictionary } from "@/data/i18n";
import { LOCALE_COOKIE, SITE_CONFIG, type Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { cn } from "@/lib/cn";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const { enabled: soundEnabled, toggle: toggleSound, playClick } = useSoundEngine();

  const targetLocale: Locale = locale === "zh" ? "en" : "zh";
  const switchedHref = pathname.replace(/^\/(zh|en)(?=\/|$)/, `/${targetLocale}`);

  const handleLocaleClick = () => {
    playClick();
    document.cookie = `${LOCALE_COOKIE}=${targetLocale}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-white/10 bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          onClick={playClick}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-ink transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-coin text-void">
            <GameController size={18} weight="bold" />
          </span>
          <span className="font-mono text-xs font-bold tracking-wider sm:text-sm">
            {SITE_CONFIG.brand.shortMark}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-ink-secondary md:flex"
        >
          <Link
            href={`/${locale}#featured`}
            onClick={playClick}
            className="whitespace-nowrap transition-colors hover:text-ink"
          >
            {dict.nav.featured}
          </Link>
          <Link
            href={`/${locale}#vault`}
            onClick={playClick}
            className="whitespace-nowrap transition-colors hover:text-ink"
          >
            {dict.nav.vault}
          </Link>
          <Link
            href={`/${locale}#backstage`}
            onClick={playClick}
            className="whitespace-nowrap transition-colors hover:text-ink"
          >
            {dict.nav.backstage}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchedHref}
            onClick={handleLocaleClick}
            aria-label={dict.nav.switchLocaleLabel}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 bg-panel px-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-white/25 hover:bg-panel-elevated active:scale-[0.98]"
          >
            <Translate size={14} weight="bold" className="text-ink-secondary" />
            <span>{locale === "zh" ? "EN" : "中"}</span>
          </Link>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? dict.nav.soundOn : dict.nav.soundOff}
            title={soundEnabled ? dict.nav.soundOn : dict.nav.soundOff}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors active:scale-[0.98]",
              soundEnabled
                ? "border-amber-coin/50 bg-amber-coin/15 text-amber-coin"
                : "border-white/12 bg-panel text-ink-secondary hover:border-white/25 hover:text-ink"
            )}
          >
            {soundEnabled ? (
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                <span
                  className="sound-bar w-[2.5px] rounded-full bg-amber-coin"
                  style={{ height: "12px", animationDelay: "0ms" }}
                />
                <span
                  className="sound-bar w-[2.5px] rounded-full bg-amber-coin"
                  style={{ height: "14px", animationDelay: "180ms" }}
                />
                <span
                  className="sound-bar w-[2.5px] rounded-full bg-amber-coin"
                  style={{ height: "10px", animationDelay: "340ms" }}
                />
              </span>
            ) : (
              <SpeakerSlash size={16} weight="bold" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
