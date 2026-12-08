import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GAMES, getGameBySlug, resolveGameLaunchHref } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { isValidLocale, LOCALES, SITE_CONFIG } from "@/data/site";
import { PlayHeroShowcase } from "@/components/play/PlayHeroShowcase";
import { buildPlayJsonLd, buildPlayMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    GAMES.map((game) => ({
      locale,
      slug: game.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const game = getGameBySlug(slug);
  if (!game) return {};
  return buildPlayMetadata(game, locale);
}

export default async function PlayDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const game = getGameBySlug(slug);
  if (!game) {
    notFound();
  }

  const dict = getDictionary(locale);
  const launchHref = resolveGameLaunchHref(game, locale);
  const jsonLd = buildPlayJsonLd(game, locale);

  return (
    <section className="flex flex-1 flex-col justify-center overflow-x-clip bg-void pt-22 pb-10 sm:pt-24 sm:pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}#vault`}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:text-amber-coin"
        >
          <ArrowLeft size={15} weight="bold" aria-hidden="true" />
          <span>{dict.playPage.backToVault}</span>
        </Link>

        <PlayHeroShowcase
          game={game}
          locale={locale}
          dict={dict}
          launchHref={launchHref}
        />

        {/* Secondary Navigation Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-panel px-5 py-4 sm:px-6 sm:pr-28 2xl:pr-6">
          <Link
            href={`/${locale}#vault`}
            className="text-sm font-semibold text-ink transition-colors hover:text-amber-coin"
          >
            {dict.playPage.moreFromChallenge}
          </Link>

          <a
            href={SITE_CONFIG.creator.wishPoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-coin transition-opacity hover:opacity-85"
          >
            <span>{dict.playPage.wishNext}</span>
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
