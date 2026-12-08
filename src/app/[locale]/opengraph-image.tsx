import { ImageResponse } from "next/og";
import { GAMES } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { DEFAULT_LOCALE, isValidLocale, SITE_CONFIG } from "@/data/site";
import { loadOgFonts } from "@/lib/og-fonts";
import { formatSlotNumber, getCollectionStats } from "@/lib/stats";

export const alt = "100 AI Arcade — 100 Free AI Browser Mini-Games";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function HomeOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const stats = getCollectionStats(GAMES);
  const unlockedStr = formatSlotNumber(stats.unlockedCount);

  const titleText = dict.hero.headline;
  const subText = SITE_CONFIG.brand.tagline[locale];
  const fonts = await loadOgFonts(
    `${SITE_CONFIG.brand.shortMark} NO. ${unlockedStr} / ${stats.totalGames} ${titleText} ${subText} game.qifanai.com @chuhaignc`
  );

  const fontFamily = fonts.length > 0 ? "Space Grotesk, Noto Sans SC, sans-serif" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#090B10",
          backgroundImage:
            "radial-gradient(circle at 80% 25%, rgba(255,176,0,0.22), transparent 52%), linear-gradient(180deg, #090B10 0%, #11141D 100%)",
          color: "#F5F7FB",
          fontFamily,
          border: "2px solid rgba(255,176,0,0.28)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#9DA7BA",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                backgroundColor: "#FFB000",
              }}
            />
            <span>{SITE_CONFIG.brand.shortMark}</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 12,
              backgroundColor: "#FFB000",
              color: "#090B10",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            NO. {unlockedStr} / {stats.totalGames}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#F5F7FB",
            }}
          >
            {titleText}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#9DA7BA",
            }}
          >
            {subText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#9DA7BA",
          }}
        >
          <span style={{ color: "#FFB000", fontWeight: 700 }}>game.qifanai.com</span>
          <span>{SITE_CONFIG.creator.handle}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    }
  );
}
