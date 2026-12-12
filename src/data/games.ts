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
      "playUrl must be empty, a relative path, or an http(s) URL",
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
          "credit.url must be an http(s) URL",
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
    slug: "glass-buckshot",
    title: {
      zh: "玻璃轮盘",
      en: "Glass Buckshot",
    },
    tagline: {
      zh: "再按一颗倍率翻倍，踩错一格退回第 1 关——心跳响起时，你还敢落指吗？",
      en: "One more key doubles your gain; one fracture resets you to Stage 1. When the heartbeat starts, dare you press?",
    },
    description: {
      zh: "25 颗折射玻璃键下藏着暗裂，踩错一颗整盘炸碎、退回第 1 关。零压青光一按共振掀开整圈，细纹、琥珀、血红蛛网如实预告周围八格暗雷——你越会算，越难收手。亮过半盘踏入贪婪区，灯暗只剩心跳，新增倍率直接翻倍，从 1,000 分一路冲向第 12 关 1,500 万分。每盘支持 SHA-256 验盘，每日同盘首战定胜负，输了赖不了机器。",
      en: "Hidden fractures lurk under 25 glass keys—hit one and you drop straight back to Stage 1. Yet you aren't guessing blind: cyan triggers chain resonance, while hairline, amber, and crimson cracks map all eight neighbors, making every next tap harder to resist. Pass halfway into the Greed Zone and the lights dim to a heartbeat as multiplier gains double, climbing from 1,000 to 15,000,000 across 12 stages. Provably fair via SHA-256, plus a one-shot Daily Board—no blaming the machine.",
    },
    playUrl: "https://www.bilibili.com/toy/glass-buckshot/index.html",
    cover: "/games/glass-buckshot.jpg",
    coverAlt: {
      zh: "玻璃轮盘 Glass Buckshot 免费在线小游戏画面：暗黑实验仪界面中央的 5×5 冰蓝折射玻璃键盘，部分键帽亮出青蓝宝石与琥珀、血红应力裂纹，上方显示 8.50× 倍率与贪婪区进度条",
      en: "Glass Buckshot free browser game screen showing a 5×5 ice-blue refractive glass keyboard on a dark lab console, with lit keys glowing cyan, amber, and crimson stress cracks below an 8.50× multiplier readout and Greed Zone meter",
    },
    tags: ["strategy", "puzzle"],
    aiTools: ["Codex"],
    hoursSpent: 8,
    releaseDate: "2026-12-12",
    credit: {
      name: "@chuhaignc",
      url: "https://x.com/chuhaignc",
    },
    featured: true,
    isSample: false,
  },
  {
    number: 2,
    slug: "caramel-pudding",
    title: {
      zh: "焦糖布丁",
      en: "Caramel Pudding",
    },
    tagline: {
      zh: "糖衣还没裂——继续烤到深琥珀，还是现在一勺敲碎？",
      en: "The sugar crust hasn't cracked yet—torch it to deep amber, or shatter it now?",
    },
    description: {
      zh: "按住喷枪，火焰只烤焦碰到的那一寸，浅金慢慢滚成深琥珀。轻敲炸出细密蛛网，重按整片酥脆塌落。勺背轻拍，蛋奶先陷下去再抖着弹回来，触感直震手腕。舀走的那一口补不回来，想重来只能再端一盘——香草、莓果、抹茶，软硬全由你亲手调。",
      en: "Hold the torch and the flame only caramelizes where it kisses, turning pale gold into deep amber. Tap lightly for a spiderweb crackle; press harder to collapse the shell in crisp sheets. Pat with the spoon back and the custard dents, then wobbles right back into your wrist. Every bite you scoop is gone for good until you plate a fresh one—vanilla, berry, or matcha, dialed to your exact jiggle.",
    },
    playUrl: "https://www.bilibili.com/toy/caramel-pudding/index.html",
    cover: "/games/caramel-pudding.jpg",
    coverAlt: {
      zh: "焦糖布丁免费在线小游戏画面：鼠尾草绿格纹餐桌上的焦糖布丁，糖面烤成琥珀色，白瓷盘边立着薄荷绿焙烤喷枪",
      en: "Caramel Pudding free browser game screen showing an amber-crusted pudding on a sage gingham table, with a mint pastry torch beside the white plate",
    },
    tags: ["casual", "physics"],
    aiTools: ["Codex"],
    hoursSpent: 8,
    releaseDate: "2026-12-10",
    credit: {
      name: "@chuhaignc",
      url: "https://x.com/chuhaignc",
    },
    featured: true,
    isSample: false,
  },
  {
    number: 3,
    slug: "peel-lab",
    title: {
      zh: "Peel Lab",
      en: "Peel Lab",
    },
    tagline: {
      zh: "开局白送 5 张拆包券！撕出隐藏镭射闪膜，亲手贴满你的 iPhone 17 Pro。",
      en: "Start with 5 free tear tickets—hunt hidden holographic foils and sticker-bomb your iPhone 17 Pro.",
    },
    description: {
      zh: "进门先领 5 张免费拆包券，原色贴纸随撕随贴不留痕。每包开出 3 枚，平均每 4 包藏着一张镭射闪膜——三个系列各 9 个空位，没集齐就会一直空着吊你胃口。后壳怎么排全由你定，晒出成品还能再白嫖一张新券。",
      en: "Walk in with 5 free tear tickets and peel-and-place matte decals as many times as you like. Every pack deals three stickers, with roughly 1 in 4 hiding a holographic foil—and 9 empty slots per series waiting to be filled. Style the back plate your way, then share your build to unlock another ticket.",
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
  {
    number: 4,
    slug: "red-panda-shuihu",
    title: {
      zh: "水浒英雄聚首",
      en: "Heroes Muster",
    },
    tagline: {
      zh: "亲手撕开童年干脆面！50 包一遇的错版宋江、武松，你几包能出？",
      en: "Rip open a nostalgic snack bag—1-in-50 misprint legends hide among 118 heroes. How fast can you pull one?",
    },
    description: {
      zh: "沿封口亲手撕开包装，听面渣簌簌落下，再翻开今天的手气。118 张全套卡池里，地煞常出、天罡少见、六大恶人稀缺，宋江、林冲、鲁智深、武松的错版更是大约 50 包才现身一张。空位会一直等你补齐；抽重别慌，同稀有度支持 1 对 1 换新卡，集齐战绩还能直接甩给朋友晒脸。",
      en: "Rip the seal yourself, watch the noodle crumbs fall, and flip your pull. Across 118 collectible cards, Earthly Stars drop often, Heavenly Stars stay rare, the Six Villains play hard to get, and misprints of Song Jiang, Lin Chong, Lu Zhishen, or Wu Song surface roughly once every 50 bags. Duplicates trade 1-for-1 for a missing card of the same tier—then send your count and dare a friend to beat it.",
    },
    playUrl: "https://www.bilibili.com/toy/red-panda-shuihu/index.html",
    cover: "/games/red-panda-shuihu.jpg",
    coverAlt: {
      zh: "水浒英雄聚首免费在线小游戏画面：小卖部木桌上悬浮的小熊猫干脆面袋，袋面印着吃面的小熊猫",
      en: "Heroes Muster free browser game screen showing a red-panda crispy-noodle bag floating above a wooden shop counter",
    },
    tags: ["casual"],
    aiTools: ["Codex"],
    hoursSpent: 4,
    releaseDate: "2026-12-10",
    credit: {
      name: "@chuhaignc",
      url: "https://x.com/chuhaignc",
    },
    featured: true,
    isSample: false,
  },
  {
    number: 5,
    slug: "pokequiz",
    title: {
      zh: "PokéQuiz 猜猜我是谁",
      en: "PokéQuiz",
    },
    tagline: {
      zh: "真老粉敢不看图吗？只听叫声，你能盲猜几只初代宝可梦？",
      en: "Real Gen-1 fans don't need eyes—how many of the 151 Kanto Pokémon can you name by cry alone?",
    },
    description: {
      zh: "收录关都初代全套 151 只宝可梦，每局只要 10 题。从看剪影四选一的普通局、六维雷达精英局，一路闯到只听叫声盲猜的大师局——答对解锁闪光形态与隐藏特性，测测你能亲手点亮多少格童年图鉴。",
      en: "All 151 original Kanto Pokémon in brisk 10-question runs. Climb from 4-choice silhouettes and 6-stat Elite radar charts to cry-only Master rounds—unlock Shinies, hidden abilities, and prove how much of your childhood Pokédex you truly remember.",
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
  if (flagged.length > 0) return flagged.slice(0, 3);
  return GAMES.slice(0, 3);
}

export function resolveGameLaunchHref(
  game: GameEntry,
  locale: "zh" | "en",
): string {
  if (game.playUrl && game.playUrl.length > 0) {
    return game.playUrl;
  }
  return `/${locale}/play/${game.slug}`;
}

export function isExternalUrl(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
