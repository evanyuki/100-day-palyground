import { ImageResponse } from "next/og";
import { getGameBySlug } from "@/data/games";
import { getDictionary } from "@/data/i18n";
import { DEFAULT_LOCALE, isValidLocale, SITE_CONFIG } from "@/data/site";
import { loadOgFonts, readPublicImageAsDataUrl } from "@/lib/og-fonts";
import { formatSlotNumber } from "@/lib/stats";

export const alt = "100 AI Arcade — Play Free AI Browser Mini-Game";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function PlayOgImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const game = getGameBySlug(slug);

  if (!game) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#090B10",
            color: "#FFB000",
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          {SITE_CONFIG.brand.shortMark}
        </div>
      ),
      size
    );
  }

  const slotStr = formatSlotNumber(game.number);
  const titleText = game.title[locale];
  const taglineText = game.tagline[locale];
  const genreLabels = game.tags.map((t) => dict.tags[t]).join(" · ");

  const [fonts, coverDataUrl] = await Promise.all([
    loadOgFonts(
      `NO. ${slotStr} / 100 ${titleText} ${taglineText} ${genreLabels} ${SITE_CONFIG.brand.shortMark} game.qifanai.com`
    ),
    readPublicImageAsDataUrl(game.cover),
  ]);

  const fontFamily = fonts.length > 0 ? "Space Grotesk, Noto Sans SC, sans-serif" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          justifyContent: "space-between",
          gap: "40px",
          padding: "52px 56px",
          backgroundColor: "#090B10",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,176,0,0.18), transparent 55%)",
          color: "#F5F7FB",
          fontFamily,
          border: "2px solid rgba(255,176,0,0.32)",
        }}
      >
        {/* Left cartridge metadata column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "52%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 10,
                  backgroundColor: "#FFB000",
                  color: "#090B10",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                NO. {slotStr}
              </div>
              <span style={{ fontSize: 20, color: "#9DA7BA", fontWeight: 700 }}>
                {genreLabels}
              </span>
            </div>

            <div
              style={{
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.12,
                color: "#F5F7FB",
              }}
            >
              {titleText}
            </div>

            <div
              style={{
                fontSize: 24,
                lineHeight: 1.45,
                color: "#9DA7BA",
              }}
            >
              {taglineText}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.12)",
              paddingTop: "20px",
              fontSize: 20,
            }}
          >
            <span style={{ color: "#FFB000", fontWeight: 700 }}>game.qifanai.com</span>
            <span style={{ color: "#9DA7BA" }}>{SITE_CONFIG.brand.shortMark}</span>
          </div>
        </div>

        {/* Right game cover frame */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "46%",
            borderRadius: 20,
            overflow: "hidden",
            border: "2px solid rgba(255,176,0,0.45)",
            backgroundColor: "#11141D",
          }}
        >
          {coverDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverDataUrl}
              alt={titleText}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div style={{ display: "flex", fontSize: 40, color: "#FFB000", fontWeight: 700 }}>
              {`NO. ${slotStr}`}
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    }
  );
}
