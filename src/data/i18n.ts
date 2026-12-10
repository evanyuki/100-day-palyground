import type { GameTagKey } from "./games";
import type { Locale } from "./site";

export interface Dictionary {
  seo: {
    homeTitle: string;
    homeDescription: string;
    homeKeywords: string[];
    playTitleSuffix: string;
    playTitleActionPrefix: string;
    playTitleActionSuffix: string;
    playDescCta: string;
  };
  nav: {
    featured: string;
    vault: string;
    backstage: string;
    soundOn: string;
    soundOff: string;
    switchLocaleLabel: string;
  };
  hero: {
    headline: string;
    headlineLine1: string;
    headlineLine2: string;
    subtext: string;
    slotPrefix: string;
    primaryCta: string;
    secondaryCta: string;
    progressLine: string;
    overclockLabel: string;
  };
  featured: {
    title: string;
    subtitle: string;
    featuredBadge: string;
    detailBadge: string;
    playNow: string;
    shareCard: string;
    copied: string;
    sampleTag: string;
    progressLabel: string;
    sealedRemaining: string;
    openVaultModalCta: string;
    comingSoonTitle: string;
    comingSoonDesc: string;
    comingSoonLockedToast: string;
    wishTileTitle: string;
    wishTileDesc: string;
    wishCta: string;
  };
  vault: {
    title: string;
    subtitle: string;
    openBoxCta: string;
    unlockedCountLabel: string;
    progressBanner: string;
    lockedFeedbackPrefix: string;
    lockedFeedbackSuffix: string;
    lockedLabel: string;
    milestoneLabel: string;
    halfwayLabel: string;
    finaleLabel: string;
    playBadge: string;
    modalTitle: string;
    modalSubtitle: string;
    modalShare: string;
    modalCopied: string;
    modalClose: string;
    floatingBoxAria: string;
    floatingBoxHint: string;
    tunnelHint: string;
    tunnelPrev: string;
    tunnelNext: string;
    tunnelPause: string;
    tunnelResume: string;
    tunnelLockedDesc: string;
    tunnelCloseFocus: string;
  };
  backstage: {
    title: string;
    subtitle: string;
    hoursUnit: string;
    wishTitle: string;
    wishSubtitle: string;
    wishCta: string;
    followOnX: string;
  };
  playPage: {
    backToVault: string;
    slotLabel: string;
    sampleNotice: string;
    launchGame: string;
    copyShareLink: string;
    copiedLink: string;
    hoursLabel: string;
    releaseLabel: string;
    toolsLabel: string;
    creditLabel: string;
    tagsLabel: string;
    moreFromChallenge: string;
    wishNext: string;
  };
  cursor: {
    play: string;
  };
  tags: Record<GameTagKey, string>;
  footer: {
    rights: string;
    builtBy: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  zh: {
    seo: {
      homeTitle: "100 款免费 AI 小游戏在线玩 | 免下载免登录 · 3 秒开局网页街机",
      homeDescription:
        "免下载、免登录、0 广告，点开浏览器 3 秒开玩！独立开发者用 AI 持续打造 100 款上头网页小游戏：解压物理、童年抽卡、听声猜宝可梦与魔性街机。支持手气盲抽开局，还能去 X 认领下一格卡带署名。",
      homeKeywords: [
        "AI小游戏",
        "免费网页小游戏",
        "免下载小游戏",
        "即点即玩小游戏",
        "100款小游戏",
        "摸鱼解压小游戏",
        "在线街机游戏",
        "HTML5小游戏",
        "AI编程小游戏",
        "起帆AI",
        "100 AI Arcade",
      ],
      playTitleSuffix: "百款 AI 小游戏实验室",
      playTitleActionPrefix: "",
      playTitleActionSuffix: "免费在线玩",
      playDescCta: "免下载、免登录、0 广告，点开浏览器 3 秒全屏开玩。",
    },
    nav: {
      featured: "头号必玩",
      vault: "百款金库",
      backstage: "幕后揭秘",
      soundOn: "关闭背景音乐与音效",
      soundOff: "开启背景音乐与音效",
      switchLocaleLabel: "Switch to English",
    },
    hero: {
      headline: "100 款免费 AI 小游戏，点开 3 秒就上头",
      headlineLine1: "100 款免费 AI 小游戏",
      headlineLine2: "点开 3 秒，根本停不下来",
      subtext:
        "免下载、免登录、0 广告。一个人 + AI 正在把 100 个离谱脑洞塞进浏览器——友情提醒：开会前 5 分钟千万别点开。",
      slotPrefix: "NO.",
      primaryCta: "盲抽一局 · 3 秒开玩",
      secondaryCta: "逛逛 100 格盲盒墙",
      progressLine: "已解锁 {unlocked} 款可玩 · 还有 {locked} 格盲盒持续拆封",
      overclockLabel: "拉满街机火力",
    },
    featured: {
      title: "头号必玩",
      subtitle:
        "先把最容易上头的几台机子摆在台前——不用挑花眼，点封面 3 秒直接进局。",
      featuredBadge: "01 号首发",
      detailBadge: "详情",
      playNow: "立刻开玩",
      shareCard: "甩给朋友试手气",
      copied: "链接已复制，快去考考他",
      sampleTag: "首发预览卡带",
      progressLabel: "百款解锁进度",
      sealedRemaining: "还有 {locked} 个怪脑洞正在拆封路上",
      openVaultModalCta: "拆开 100 格盲盒墙",
      comingSoonTitle: "NO. {slot} 封条未拆",
      comingSoonDesc: "下一款正在实验台死磕手感。点一下听听锁芯声，顺便猜猜是什么。",
      comingSoonLockedToast: "真锁着呢！去 X 留一句脑洞，下一格直接印你名字",
      wishTileTitle: "下一格做什么，你说了算",
      wishTileDesc:
        "评论区甩一句你最想玩的奇怪设定——做出来直接把你的 ID 永久印在卡带上。",
      wishCta: "去 X 认领下一格署名",
    },
    vault: {
      title: "100 格秘密游戏金库",
      subtitle:
        "已点亮 {unlocked} 格，深处还封存着 {locked} 款未知玩法。顺手收藏金库，下次想摸鱼 3 分钟，回来拆一格新的。",
      openBoxCta: "拆开 100 格盲盒墙",
      unlockedCountLabel: "已解锁可玩",
      progressBanner: "金库拆封进度 · 还有 {locked} 格未知玩法待亮起",
      lockedFeedbackPrefix: "NO.",
      lockedFeedbackSuffix: "还在实验室保密施工——去 X 甩个点子，这一格直接印你名字！",
      lockedLabel: "未拆封",
      milestoneLabel: "节点彩蛋",
      halfwayLabel: "50 号半程大作",
      finaleLabel: "100 号终极压轴",
      playBadge: "PLAY",
      modalTitle: "100 款 AI 小游戏盲盒墙",
      modalSubtitle: "从 01 号一路拆到 100 号终极压轴——点亮一格玩一格，看看还能挖出什么怪脑洞。",
      modalShare: "分享整座金库",
      modalCopied: "链接已复制",
      modalClose: "关闭盲盒墙",
      floatingBoxAria: "打开 100 款 AI 小游戏盲盒墙",
      floatingBoxHint: "拆盲盒",
      tunnelHint: "拖拽穿梭金库 · 长按涡轮加速 · 点击任意卡带近距离查验",
      tunnelPrev: "后退",
      tunnelNext: "穿梭",
      tunnelPause: "暂停巡航",
      tunnelResume: "继续巡航",
      tunnelLockedDesc: "封条未拆。每款都手工调到上头再放出——去 X 甩一句脑洞，抢占下一格卡带署名。",
      tunnelCloseFocus: "返回通道",
    },
    backstage: {
      title: "一个人 + AI，怎么搓出这些游戏",
      subtitle:
        "没有大厂团队，也没有弹窗广告——只有一个人、几款 AI 模型和停不下来的怪点子。每款卡带的真实耗时和幕后工具链，全部透明摊开。",
      hoursUnit: "小时",
      wishTitle: "你出 1 句离谱脑洞，我用 AI 帮你做成游戏",
      wishSubtitle:
        "不管是超解压的物理手感、童年情怀抽卡，还是 30 秒一局的极限反应——不用写策划案，去 X 置顶帖甩一句话。一旦上线，你的 ID 永久印在卡带致谢栏。",
      wishCta: "去 X 认领下一格署名",
      followOnX: "百款造坑实况 · 创意席位开放认领 · @chuhaignc",
    },
    playPage: {
      backToVault: "返回 100 格金库",
      slotLabel: "卡带编号",
      sampleNotice:
        "01 号首发预览卡带——正式游戏部署完成后，这里将直接全屏开玩。",
      launchGame: "免登录 · 立刻全屏开玩",
      copyShareLink: "甩给朋友考考他",
      copiedLink: "链接已复制，快发给朋友",
      hoursLabel: "真实耗时",
      releaseLabel: "上线日期",
      toolsLabel: "幕后 AI",
      creditLabel: "创意署名",
      tagsLabel: "玩法标签",
      moreFromChallenge: "逛逛其余 100 格金库",
      wishNext: "脑洞够大？去 X 认领下一格署名",
    },
    cursor: {
      play: "PLAY",
    },
    tags: {
      arcade: "街机",
      action: "动作",
      puzzle: "解谜",
      roguelike: "肉鸽",
      physics: "物理",
      strategy: "策略",
      rhythm: "节奏",
      casual: "休闲",
    },
    footer: {
      rights: "100 AI ARCADE",
      builtBy: "@chuhaignc · 一个人 + AI 的百款网页小游戏实验",
    },
  },
  en: {
    seo: {
      homeTitle: "100 Free AI Mini-Games Online | Zero-Download Instant Browser Arcade",
      homeDescription:
        "Zero downloads, zero signups, zero ads—play in 3 seconds. One builder and AI shipping 100 addictive browser mini-games: tactile toys, nostalgic blind-bag pulls, quizzes & arcade dares. Roll a random drop or claim the next cartridge credit on X.",
      homeKeywords: [
        "free AI mini games",
        "100 mini games",
        "instant browser games",
        "no download web games",
        "free online arcade games",
        "HTML5 mini games",
        "indie AI browser games",
        "play free web games",
        "100 AI Arcade",
      ],
      playTitleSuffix: "100 AI Arcade",
      playTitleActionPrefix: "Play ",
      playTitleActionSuffix: " Free Online",
      playDescCta: "Zero downloads, zero signups, zero ads—play fullscreen in 3 seconds.",
    },
    nav: {
      featured: "Play First",
      vault: "100-Slot Vault",
      backstage: "How It's Made",
      soundOn: "Mute arcade music & SFX",
      soundOff: "Play arcade music & SFX",
      switchLocaleLabel: "切换到中文",
    },
    hero: {
      headline: "100 Free AI Mini-Games. 3 Seconds In, Hard to Quit.",
      headlineLine1: "100 Free AI Mini-Games",
      headlineLine2: "3 seconds in. Hard to quit.",
      subtext:
        "Zero downloads. Zero signups. Zero ads. One builder and AI cramming 100 playable ideas into your browser—fair warning, don't click five minutes before a meeting.",
      slotPrefix: "NO.",
      primaryCta: "Roll a Random Game",
      secondaryCta: "Explore All 100 Slots",
      progressLine: "{unlocked} playable right now · {locked} mystery slots still sealed",
      overclockLabel: "Crank Arcade Heat",
    },
    featured: {
      title: "PLAY THESE FIRST",
      subtitle:
        "Skip the decision fatigue—the fastest rabbit holes sit right up front. Click any cover to jump straight in.",
      featuredBadge: "No. 01 Launch",
      detailBadge: "Info",
      playNow: "Play Free",
      shareCard: "Dare a friend",
      copied: "Copied—dare a friend",
      sampleTag: "Launch Preview",
      progressLabel: "Vault Unlock Progress",
      sealedRemaining: "{locked} more wild drops still sealed",
      openVaultModalCta: "Crack Open All 100 Slots",
      comingSoonTitle: "NO. {slot} Still Under Seal",
      comingSoonDesc:
        "Next drop is being hand-tuned on the workbench. Tap to rattle the deadbolt.",
      comingSoonLockedToast:
        "Locked tight! Drop one wild idea on X to put your name on this slot.",
      wishTileTitle: "You Pick What Drops Next",
      wishTileDesc:
        "Drop one weird mechanic on X. If we ship it, your handle gets stamped on the cartridge for good.",
      wishCta: "Claim This Slot on X",
    },
    vault: {
      title: "The 100-Cartridge Vault",
      subtitle:
        "{unlocked} lit and playable now, with {locked} mystery games still sealed down the corridor. Bookmark the vault—next time you have 3 minutes to spare, unbox a new drop.",
      openBoxCta: "Open All 100 Slots",
      unlockedCountLabel: "Playable",
      progressBanner: "Vault progress · {locked} sealed drops waiting to unlock",
      lockedFeedbackPrefix: "NO.",
      lockedFeedbackSuffix: "is still sealed in the lab—pitch your twist on X and claim the credit!",
      lockedLabel: "Sealed",
      milestoneLabel: "Milestone",
      halfwayLabel: "No. 50 Halfway Boss",
      finaleLabel: "No. 100 Grand Finale",
      playBadge: "PLAY",
      modalTitle: "All 100 AI Mini-Games",
      modalSubtitle:
        "From Cartridge #01 to the #100 Grand Finale—play every lit slot and watch the rest unlock.",
      modalShare: "Share the Vault",
      modalCopied: "Link Copied",
      modalClose: "Close vault wall",
      floatingBoxAria: "Open the 100 AI Mini-Games vault wall",
      floatingBoxHint: "Unbox",
      tunnelHint: "Drag to fly the vault · Hold to turbo-boost · Click any cartridge to inspect",
      tunnelPrev: "Back",
      tunnelNext: "Fly Forward",
      tunnelPause: "Pause",
      tunnelResume: "Resume",
      tunnelLockedDesc:
        "Still under seal. Every cartridge is hand-tuned before launch—pitch the next mechanic on X to claim the credit.",
      tunnelCloseFocus: "Back to Tunnel",
    },
    backstage: {
      title: "Built Solo With AI, Shipped in Hours",
      subtitle:
        "No studio, no ad-stuffed portal—just one builder, frontier AI models, and oddball ideas. Every cartridge exposes its real build hours and exact stack.",
      hoursUnit: "hrs",
      wishTitle: "Drop 1 Wild Idea. We'll Build It Playable.",
      wishSubtitle:
        "Tactile physics toys, nostalgic blind-bag pulls, or 30-second reflex dares—no spec doc needed. Drop one sentence on X; if it ships, your handle is permanently stamped on the cartridge.",
      wishCta: "Claim Your Slot on X",
      followOnX: "Live 100-Game Build Log · Open Idea Slots · @chuhaignc",
    },
    playPage: {
      backToVault: "Back to the Vault",
      slotLabel: "Cartridge",
      sampleNotice:
        "Cartridge #01 preview slot—fullscreen launch goes live here as soon as the build deploys.",
      launchGame: "Play Free Fullscreen",
      copyShareLink: "Copy Link & Dare a Friend",
      copiedLink: "Copied—send the challenge",
      hoursLabel: "Build Time",
      releaseLabel: "Shipped On",
      toolsLabel: "AI Stack",
      creditLabel: "Idea Credit",
      tagsLabel: "Genres",
      moreFromChallenge: "Explore All 100 Vault Slots",
      wishNext: "Got a wild idea? Claim the next slot on X",
    },
    cursor: {
      play: "PLAY",
    },
    tags: {
      arcade: "Arcade",
      action: "Action",
      puzzle: "Puzzle",
      roguelike: "Roguelike",
      physics: "Physics",
      strategy: "Strategy",
      rhythm: "Rhythm",
      casual: "Casual",
    },
    footer: {
      rights: "100 AI ARCADE",
      builtBy: "100 AI Mini-Games · Built solo in public by @chuhaignc",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
