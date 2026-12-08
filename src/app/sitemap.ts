import type { MetadataRoute } from "next";
import { GAMES } from "@/data/games";
import { LOCALES, SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const latestReleaseDate =
    GAMES.length > 0 ? new Date(GAMES[GAMES.length - 1].releaseDate) : new Date();

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: latestReleaseDate,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        "zh-CN": `${baseUrl}/zh`,
        en: `${baseUrl}/en`,
        "x-default": `${baseUrl}/zh`,
      },
    },
  }));

  const gameEntries: MetadataRoute.Sitemap = GAMES.flatMap((game) =>
    LOCALES.map((locale) => ({
      url: `${baseUrl}/${locale}/play/${game.slug}`,
      lastModified: new Date(game.releaseDate),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          "zh-CN": `${baseUrl}/zh/play/${game.slug}`,
          en: `${baseUrl}/en/play/${game.slug}`,
          "x-default": `${baseUrl}/zh/play/${game.slug}`,
        },
      },
    }))
  );

  return [...homeEntries, ...gameEntries];
}
