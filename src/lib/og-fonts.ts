import { readFile } from "node:fs/promises";
import path from "node:path";

export interface OgFontEntry {
  name: string;
  data: ArrayBuffer;
  style: "normal";
  weight: 700;
}

/**
 * Loads a tiny subsetted Google Font (Space Grotesk or Noto Sans SC) for Satori ImageResponse
 * with strict timeout and zero-crash fallback for offline builds.
 */
async function fetchGoogleFontSubset(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      family
    )}:wght@700&text=${encodeURIComponent(text)}`;

    const cssRes = await fetch(cssUrl, {
      signal: controller.signal,
      headers: {
        // Older UA instructs Google Fonts to serve TTF/WOFF compatible with Satori
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
      next: { revalidate: 86400 },
    });

    if (!cssRes.ok) {
      clearTimeout(timer);
      return null;
    }

    const css = await cssRes.text();
    const match = css.match(/src:\s*url\((https:\/\/[^)]+)\)\s*format\(['"](?:truetype|opentype|woff)['"]\)/);
    if (!match?.[1]) {
      clearTimeout(timer);
      return null;
    }

    const fontRes = await fetch(match[1], { signal: controller.signal });
    clearTimeout(timer);
    if (!fontRes.ok) return null;
    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

export async function loadOgFonts(text: string): Promise<OgFontEntry[]> {
  const uniqueChars = Array.from(new Set(text)).join("");
  const hasCjk = /[\u4e00-\u9fff]/.test(uniqueChars);

  const [latinData, cjkData] = await Promise.all([
    fetchGoogleFontSubset("Space Grotesk", uniqueChars),
    hasCjk ? fetchGoogleFontSubset("Noto Sans SC", uniqueChars) : Promise.resolve(null),
  ]);

  const fonts: OgFontEntry[] = [];
  if (latinData) {
    fonts.push({ name: "Space Grotesk", data: latinData, style: "normal", weight: 700 });
  }
  if (cjkData) {
    fonts.push({ name: "Noto Sans SC", data: cjkData, style: "normal", weight: 700 });
  }
  return fonts;
}

/**
 * Reads a local public/ asset as an embedded data URI so OG image generation works
 * identically during local dev, static build, and edge/node production.
 */
export async function readPublicImageAsDataUrl(publicRelativePath: string): Promise<string | null> {
  try {
    if (publicRelativePath.startsWith("http://") || publicRelativePath.startsWith("https://")) {
      return publicRelativePath;
    }
    const cleanRel = publicRelativePath.replace(/^\/+/, "");
    const absPath = path.join(process.cwd(), "public", cleanRel);
    const buffer = await readFile(absPath);
    const ext = path.extname(cleanRel).toLowerCase();
    const mime =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}
