import Link from "next/link";
import { ArrowUpRight, GameController } from "@phosphor-icons/react/dist/ssr";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";

interface ArcadeFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function ArcadeFooter({ locale, dict }: ArcadeFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-void pt-8 pb-24 sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 sm:pr-28 lg:px-8 lg:pr-28">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-panel-elevated text-amber-coin">
            <GameController size={17} weight="bold" />
          </span>
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-ink">
              {dict.footer.rights}
            </p>
            <p className="text-xs text-ink-muted">{dict.footer.builtBy}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-ink-secondary">
          <Link
            href="/zh"
            aria-current={locale === "zh" ? "page" : undefined}
            className={
              locale === "zh"
                ? "font-semibold text-amber-coin"
                : "transition-colors hover:text-ink"
            }
          >
            中文版
          </Link>
          <Link
            href="/en"
            aria-current={locale === "en" ? "page" : undefined}
            className={
              locale === "en"
                ? "font-semibold text-amber-coin"
                : "transition-colors hover:text-ink"
            }
          >
            English
          </Link>
          <a
            href={SITE_CONFIG.creator.xProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-ink transition-colors hover:text-amber-coin"
          >
            <span>{SITE_CONFIG.creator.handle}</span>
            <ArrowUpRight size={13} weight="bold" />
          </a>
        </div>
      </div>
    </footer>
  );
}
