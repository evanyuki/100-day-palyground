import { z } from "zod";

export const GAME_TAG_KEYS = [
  "arcade",
  "action",
  "puzzle",
  "roguelike",
  "physics",
  "strategy",
  "rhythm",
  "casual",
] as const;

export type GameTagKey = (typeof GAME_TAG_KEYS)[number];

const LocalizedTextSchema = z.object({
  zh: z.string().min(1),
  en: z.string().min(1),
});

export const GameEntrySchema = z.object({
  number: z.number().int().min(1).max(100),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase kebab-case"),
  title: LocalizedTextSchema,
  tagline: LocalizedTextSchema,
  description: LocalizedTextSchema,
  /**
   * 点击游戏卡片直接新标签页打开此链接。
   * 真实游戏上线后请填写完整外链（例如 "https://orbit-breaker.game.qifanai.com"）。
   * 留空时默认回退到本站 /play/[slug] 详情页，防止空链接报错。
   */
  playUrl: z
    .string()
    .refine(
      (val) =>
        val === "" ||
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("/"),
      "playUrl must be empty, a relative path, or an http(s) URL"
    ),
  cover: z.string().min(1),
  coverAlt: LocalizedTextSchema,
  tags: z.array(z.enum(GAME_TAG_KEYS)).min(1),
  aiTools: z.array(z.string().min(1)).min(1),
  hoursSpent: z.number().positive(),
  releaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** 创意出题人 / 社区署名（不填默认展示站长 @chuhaignc） */
  credit: z
    .object({
      name: z.string().min(1),
      url: z
        .string()
        .refine(
          (val) => val.startsWith("https://") || val.startsWith("http://"),
          "credit.url must be an http(s) URL"
        )
        .optional(),
    })
    .optional(),
  featured: z.boolean().default(false),
  /** 仅用于标记尚未替换为真实外链的首发占位卡带，上线真实游戏后设为 false 即可 */
  isSample: z.boolean().optional(),
});

export type GameEntry = z.infer<typeof GameEntrySchema>;

/**
 * 唯一数据源：每次上线一款新游戏只需往此数组追加 1 条记录，
 * 首屏计数器、王牌必玩榜、100 格游戏金库、幕后统计、sitemap 与动态 OG 均会自动更新。
 */
const RAW_GAMES: GameEntry[] = [
  {
    number: 1,
    slug: "pokequiz",
    title: {
      zh: "PokéQuiz 猜猜我是谁",
      en: "PokéQuiz",
    },
    tagline: {
      zh: "看剪影只是热身——敢只听叫声，盲猜 151 只初代宝可梦吗？",
      en: "Silhouettes are just the warm-up—can you name all 151 Kanto Pokémon by cry alone?",
    },
    description: {
      zh: "收录关都初代 151 只宝可梦，每局 10 题。从看剪影四选一的普通局、解锁六维雷达图的精英局，一路挑战到只听叫声盲猜的大师局——答对还能解锁闪光形态与隐藏特性，亲手点亮整本初代图鉴。",
      en: "All 151 Gen-1 Kanto Pokémon across brisk 10-question runs. Warm up with 4-choice silhouettes, unlock 6-stat radar charts in Elite mode, then face cry-only Master rounds to unlock Shinies, hidden abilities, and your full Pokédex.",
    },
    playUrl: "https://www.bilibili.com/toy/kanto-pokequiz",
    cover: "/games/pokequiz.jpg",
    coverAlt: {
      zh: "PokéQuiz 宝可梦猜猜我是谁免费在线小游戏界面：复古关都电视机剪影画面与普通、精英、大师三级挑战菜单",
      en: "PokéQuiz Kanto Vision free browser mini-game screen showing a retro TV Pokémon silhouette alongside Normal, Elite, and Master challenge modes",
    },
    tags: ["casual"],
    aiTools: ["Codex"],
    hoursSpent: 4,
    releaseDate: "2026-12-08",
    credit: {
      name: "@chuhaignc",
      url: "https://x.com/chuhaignc",
    },
    featured: true,
    isSample: false,
  },
  {
    number: 2,
    slug: "peel-lab",
    title: {
      zh: "Peel Lab 后壳撕贴乐",
      en: "Peel Lab",
    },
    tagline: {
      zh: "敢把镭射闪膜贴满一台 iPhone 17 Pro 吗？撕开，只是热身。",
      en: "Can you cover an iPhone 17 Pro in foil stickers? Peeling one is just the warm-up.",
    },
    description: {
      zh: "进门就有 5 张拆包券，原色贴纸想撕就撕、想贴就贴。每包开出三枚，大约四包里有一包藏着镭射闪膜——三个系列各九个空格，没集齐就会一直空着。后壳怎么排你说了算，把作品分享出去，再领一张券。",
      en: "Five tear tickets when you arrive, and every matte sticker can be peeled and placed again. Packs deal three stickers, and about one pack in four hides a foil—nine slots in each series stay empty until you fill them. You decide how the case looks. Share the piece and pick up another ticket.",
    },
    playUrl: "https://www.bilibili.com/toy/peel-lab/index.html",
    cover: "/games/peel-lab.jpg",
    coverAlt: {
      zh: "Peel Lab 后壳撕贴乐封面：银色 iPhone 17 Pro 后壳特写，贴着完整的 PEEL ME 字贴和比耶的 Peely 小电脑，上方露出 ChatGPT 标志与彩虹星",
      en: "Peel Lab cover close-up of a silver iPhone 17 Pro back with a full PEEL ME decal, Peely the computer flashing a peace sign, plus the edge of a ChatGPT mark and a rainbow star",
    },
    tags: ["casual"],
    aiTools: ["Codex"],
    hoursSpent: 8,
    releaseDate: "2026-12-09",
    credit: {
      name: "@chuhaignc",
      url: "https://x.com/chuhaignc",
    },
    featured: true,
    isSample: false,
  },
];

export const GAMES: readonly GameEntry[] = z
  .array(GameEntrySchema)
  .parse(RAW_GAMES)
  .sort((a, b) => a.number - b.number);

export function getGameBySlug(slug: string): GameEntry | undefined {
  return GAMES.find((game) => game.slug === slug);
}

export function getGameByNumber(num: number): GameEntry | undefined {
  return GAMES.find((game) => game.number === num);
}

export function getFeaturedGames(): GameEntry[] {
  const flagged = GAMES.filter((game) => game.featured);
  if (flagged.length > 0) return flagged.slice(0, 4);
  return GAMES.slice(0, 4);
}

export function resolveGameLaunchHref(game: GameEntry, locale: "zh" | "en"): string {
  if (game.playUrl && game.playUrl.length > 0) {
    return game.playUrl;
  }
  return `/${locale}/play/${game.slug}`;
}

export function isExternalUrl(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
