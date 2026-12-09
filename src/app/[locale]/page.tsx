import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GAMES, getFeaturedGames } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { isValidLocale } from "@/data/site";
import { BackstageSection } from "@/components/backstage/BackstageSection";
import { FeaturedBentoSection } from "@/components/featured/FeaturedBentoSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { VaultSection } from "@/components/vault/VaultSection";
import { buildHomeJsonLd, buildHomeMetadata } from "@/lib/seo";
import { getCollectionStats, getNextSealedSlot } from "@/lib/stats";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildHomeMetadata(locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const stats = getCollectionStats(GAMES);
  const featuredGames = getFeaturedGames();
  const jsonLd = buildHomeJsonLd(locale, GAMES);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection
        locale={locale}
        dict={dict}
        unlockedCount={stats.unlockedCount}
        totalGames={stats.totalGames}
      />

      <FeaturedBentoSection
        locale={locale}
        dict={dict}
        featuredGames={featuredGames}
        unlockedCount={stats.unlockedCount}
        totalGames={stats.totalGames}
        nextSealedSlot={getNextSealedSlot()}
      />

      <VaultSection
        locale={locale}
        dict={dict}
        games={GAMES}
        totalGames={stats.totalGames}
      />

      <BackstageSection dict={dict} />
    </>
  );
}
