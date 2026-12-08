import type { Metadata } from "next";
import type { GameEntry } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { SITE_CONFIG, type Locale } from "@/data/site";
import { formatSlotNumber, getCollectionStats } from "@/lib/stats";

export function getAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const stats = getCollectionStats();
  const canonical = `/${locale}`;
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const progressTag = `${formatSlotNumber(stats.unlockedCount)}/${stats.totalGames}`;
  const title = `${dict.seo.homeTitle} (${progressTag})`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title,
    description: dict.seo.homeDescription,
    keywords: dict.seo.homeKeywords,
    category: "games",
    authors: [
      {
        name: SITE_CONFIG.creator.name[locale],
        url: SITE_CONFIG.creator.xProfileUrl,
      },
    ],
    creator: SITE_CONFIG.creator.handle,
    publisher: SITE_CONFIG.brand.title[locale],
    alternates: {
      canonical,
      languages: {
        "zh-CN": "/zh",
        en: "/en",
        "x-default": "/zh",
      },
    },
    openGraph: {
      type: "website",
      url: getAbsoluteUrl(canonical),
      siteName: SITE_CONFIG.brand.title[locale],
      title,
      description: dict.seo.homeDescription,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: [otherLocale === "zh" ? "zh_CN" : "en_US"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.seo.homeDescription,
      creator: SITE_CONFIG.creator.handle,
      site: SITE_CONFIG.creator.handle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildPlayMetadata(game: GameEntry, locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const slotStr = formatSlotNumber(game.number);
  const canonical = `/${locale}/play/${game.slug}`;
  const otherLocale: Locale = locale === "zh" ? "en" : "zh";
  const genreStr = game.tags.map((t) => dict.tags[t]).join("·");

  const title =
    locale === "zh"
      ? `${game.title.zh}${dict.seo.playTitleActionSuffix} (NO.${slotStr}) — ${genreStr} AI 小游戏 | ${dict.seo.playTitleSuffix}`
      : `${dict.seo.playTitleActionPrefix}${game.title.en}${dict.seo.playTitleActionSuffix} (NO.${slotStr}) — ${genreStr} AI Mini-Game | ${dict.seo.playTitleSuffix}`;

  const description = `${game.tagline[locale]} ${game.description[locale]} ${dict.seo.playDescCta}`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title,
    description,
    category: "games",
    keywords: [
      game.title[locale],
      locale === "zh" ? `${game.title.zh}在线玩` : `play ${game.title.en} free online`,
      `NO.${slotStr}`,
      ...game.tags.map((t) => dict.tags[t]),
      ...game.aiTools,
      ...dict.seo.homeKeywords,
    ],
    authors: [
      {
        name: SITE_CONFIG.creator.name[locale],
        url: SITE_CONFIG.creator.xProfileUrl,
      },
    ],
    creator: SITE_CONFIG.creator.handle,
    alternates: {
      canonical,
      languages: {
        "zh-CN": `/zh/play/${game.slug}`,
        en: `/en/play/${game.slug}`,
        "x-default": `/zh/play/${game.slug}`,
      },
    },
    openGraph: {
      type: "website",
      url: getAbsoluteUrl(canonical),
      siteName: SITE_CONFIG.brand.title[locale],
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: [otherLocale === "zh" ? "zh_CN" : "en_US"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: SITE_CONFIG.creator.handle,
      site: SITE_CONFIG.creator.handle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildHomeJsonLd(locale: Locale, games: readonly GameEntry[]) {
  const dict = getDictionary(locale);
  const pageUrl = getAbsoluteUrl(`/${locale}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.siteUrl}/#website`,
        url: SITE_CONFIG.siteUrl,
        name: SITE_CONFIG.brand.title[locale],
        alternateName: SITE_CONFIG.brand.shortMark,
        description: dict.seo.homeDescription,
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        publisher: { "@id": `${SITE_CONFIG.siteUrl}/#creator` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.siteUrl}/#creator`,
        name: SITE_CONFIG.creator.name[locale],
        alternateName: SITE_CONFIG.creator.handle,
        url: SITE_CONFIG.creator.xProfileUrl,
        sameAs: [SITE_CONFIG.creator.xProfileUrl],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: dict.seo.homeTitle,
        description: dict.seo.homeDescription,
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
        author: { "@id": `${SITE_CONFIG.siteUrl}/#creator` },
        mainEntity: {
          "@type": "ItemList",
          name: SITE_CONFIG.brand.title[locale],
          numberOfItems: games.length,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: games.map((game, index) => {
            const gameUrl = getAbsoluteUrl(`/${locale}/play/${game.slug}`);
            return {
              "@type": "ListItem",
              position: index + 1,
              url: gameUrl,
              item: {
                "@type": "VideoGame",
                name: `NO. ${formatSlotNumber(game.number)} · ${game.title[locale]}`,
                description: game.tagline[locale],
                url: gameUrl,
                image: getAbsoluteUrl(game.cover),
                genre: game.tags.map((tag) => dict.tags[tag]),
                operatingSystem: "Web Browser",
                gamePlatform: ["Web Browser"],
                applicationCategory: "Game",
                isAccessibleForFree: true,
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                },
              },
            };
          }),
        },
      },
    ],
  };
}

export function buildPlayJsonLd(game: GameEntry, locale: Locale) {
  const dict = getDictionary(locale);
  const slotStr = formatSlotNumber(game.number);
  const pageUrl = getAbsoluteUrl(`/${locale}/play/${game.slug}`);
  const homeUrl = getAbsoluteUrl(`/${locale}`);
  const genres = game.tags.map((tag) => dict.tags[tag]);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["VideoGame", "WebApplication"],
        "@id": `${pageUrl}#game`,
        name: game.title[locale],
        alternateName: `NO. ${slotStr} ${game.title[locale]}`,
        description: `${game.tagline[locale]} ${game.description[locale]}`,
        url: game.playUrl || pageUrl,
        mainEntityOfPage: pageUrl,
        image: {
          "@type": "ImageObject",
          url: getAbsoluteUrl(game.cover),
          caption: game.coverAlt[locale],
        },
        datePublished: game.releaseDate,
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        genre: genres,
        keywords: [...genres, ...game.aiTools].join(", "),
        playMode: "SinglePlayer",
        applicationCategory: "Game",
        operatingSystem: "Any (Web Browser)",
        browserRequirements: "Requires JavaScript and HTML5 Canvas",
        gamePlatform: ["Web Browser", "Desktop", "Mobile Web"],
        isAccessibleForFree: true,
        author: {
          "@type": "Person",
          name: SITE_CONFIG.creator.name[locale],
          alternateName: SITE_CONFIG.creator.handle,
          url: SITE_CONFIG.creator.xProfileUrl,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_CONFIG.brand.title[locale],
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `NO. ${slotStr} · ${game.title[locale]}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
