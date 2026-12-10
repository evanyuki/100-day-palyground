export type Locale = "zh" | "en";

export const LOCALES: readonly Locale[] = ["zh", "en"] as const;
export const DEFAULT_LOCALE: Locale = "zh";
export const LOCALE_COOKIE = "arcade_locale";

export function isValidLocale(value: string): value is Locale {
  return value === "zh" || value === "en";
}

export const SITE_CONFIG = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://game.qifanai.com").replace(/\/$/, ""),
  totalGames: 100,
  creator: {
    name: {
      zh: "起帆 AI",
      en: "Qifan AI",
    },
    handle: "@chuhaignc",
    xProfileUrl: "https://x.com/chuhaignc",
    wishPoolUrl: "https://x.com/chuhaignc/status/2129944901878264287",
  },
  brand: {
    shortMark: "100 AI ARCADE",
    title: {
      zh: "百款 AI 小游戏实验室",
      en: "100 AI Arcade",
    },
    tagline: {
      zh: "免下载、免登录、0 广告。100 款点开 3 秒就上头的 AI 网页小游戏。",
      en: "Zero downloads. Zero signups. Zero ads. 100 instant AI browser mini-games built to steal your next break.",
    },
  },
  accentHex: "#FFB000",
} as const;

export interface ToolstackItem {
  id: string;
  name: string;
  iconKey:
    | "siAnthropic"
    | "siGooglegemini"
    | "siNextdotjs"
    | "siTypescript"
    | "siTailwindcss"
    | "siThreedotjs"
    | "siHtml5"
    | "siVercel"
    | "siCloudflare"
    | "siGithub";
}

export const AI_TOOLSTACK: readonly ToolstackItem[] = [
  { id: "claude", name: "Claude", iconKey: "siAnthropic" },
  { id: "gemini", name: "Gemini", iconKey: "siGooglegemini" },
  { id: "nextjs", name: "Next.js", iconKey: "siNextdotjs" },
  { id: "typescript", name: "TypeScript", iconKey: "siTypescript" },
  { id: "tailwind", name: "Tailwind CSS", iconKey: "siTailwindcss" },
  { id: "webgl", name: "Three.js / WebGL", iconKey: "siThreedotjs" },
  { id: "canvas", name: "HTML5 Canvas", iconKey: "siHtml5" },
  { id: "vercel", name: "Vercel", iconKey: "siVercel" },
  { id: "cloudflare", name: "Cloudflare", iconKey: "siCloudflare" },
  { id: "github", name: "GitHub", iconKey: "siGithub" },
] as const;
