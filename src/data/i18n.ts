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
    modalSettings: string;
    disableOpenAnim: string;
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
      homeTitle: "100 款免费 AI 小游戏在线玩 | 免下载即点即玩网页街机",
      homeDescription:
        "不用下载、不用登录，点开浏览器 3 秒开局！持续更新 100 款会上瘾的 AI 网页小游戏：街机弹射、魔性物理、极限反应与微型肉鸽，支持手气盲抽开玩，还能去 X 抢下一格游戏署名。",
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
      playDescCta: "不用下载、不用登录，浏览器直接全屏开玩。",
    },
    nav: {
      featured: "头号必玩",
      vault: "百款金库",
      backstage: "脑洞创意",
      soundOn: "关闭背景音乐与音效",
      soundOff: "开启背景音乐与音效",
      switchLocaleLabel: "Switch to English",
    },
    hero: {
      headline: "100 款 AI 小游戏，点开即玩会上瘾",
      headlineLine1: "100 款 AI 小游戏",
      headlineLine2: "点开即玩，会上瘾的那种",
      subtext:
        "不用下载，也不用登录。我和 AI 正在把 100 个离谱脑洞逐个塞进浏览器——温馨提示，别在开会前点开。",
      slotPrefix: "NO.",
      primaryCta: "手气盲抽一局",
      secondaryCta: "翻看 100 格盲盒",
      progressLine: "已放出 {unlocked} 款 · 还有 {locked} 格盲盒封存中",
      overclockLabel: "街机火力",
    },
    featured: {
      title: "头号必玩",
      subtitle:
        "把最容易让人「再来一把」的几台机子摆在最前面。点封面直接进局，别客气。",
      featuredBadge: "01 号首发",
      playNow: "立刻开玩",
      shareCard: "甩给朋友",
      copied: "链接拿好了",
      sampleTag: "首发预览卡带",
      progressLabel: "百款进度",
      sealedRemaining: "还有 {locked} 个怪脑洞正在路上",
      openVaultModalCta: "拉开 100 格盲盒墙",
      comingSoonTitle: "NO. {slot} 封条还没撕",
      comingSoonDesc: "下一款正在实验台调手感。手痒可以点一下，听听锁芯声。",
      comingSoonLockedToast: "真锁着呢！去 X 甩个离谱点子，下一格可能就是你的",
      wishTileTitle: "下一格做什么，你说了算",
      wishTileDesc:
        "把你最想玩的奇怪设定扔进评论区，做出来直接把你的名字印在卡带上。",
      wishCta: "去 X 抢下一格署名",
    },
    vault: {
      title: "100 格秘密游戏金库",
      subtitle:
        "目前亮了 {unlocked} 格，深处还锁着 {locked} 款未知小游戏。顺手收藏本页，下次无聊回来拆一格新的。",
      openBoxCta: "展开 100 格图鉴",
      unlockedCountLabel: "已点亮",
      progressBanner: "金库点亮进度 · 还有 {locked} 格未拆封",
      lockedFeedbackPrefix: "NO.",
      lockedFeedbackSuffix: "还在保密施工中——去 X 留言，说不定就是你的脑洞！",
      lockedLabel: "未拆封",
      milestoneLabel: "里程碑彩蛋",
      halfwayLabel: "50 号大作",
      finaleLabel: "100 号终章",
      playBadge: "PLAY",
      modalTitle: "100 款 AI 小游戏盲盒墙",
      modalSubtitle: "从 01 号一路拆到 100 号终章彩蛋，看看已经亮了多少格。",
      modalShare: "甩给朋友",
      modalCopied: "已复制链接",
      modalSettings: "盲盒动效设置",
      disableOpenAnim: "关闭拆盒开场动画",
      modalClose: "关闭盲盒墙",
      floatingBoxAria: "打开 100 款 AI 小游戏盲盒墙",
      floatingBoxHint: "拆盲盒",
      tunnelHint: "拖拽穿梭金库 · 长按涡轮加速 · 点击任意卡带近距离查验",
      tunnelPrev: "后退",
      tunnelNext: "穿梭",
      tunnelPause: "暂停巡航",
      tunnelResume: "继续巡航",
      tunnelLockedDesc: "封条未拆。每一款都经手工调优后再放出来，欢迎去 X 抢下一格出题权。",
      tunnelCloseFocus: "返回通道",
    },
    backstage: {
      title: "这些游戏，是怎么搓出来的",
      subtitle:
        "没有大厂团队，只有一个人、几款 AI 模型和一堆奇怪点子。每款游戏的真实工时和工具链全部摊开给你看。",
      hoursUnit: "小时",
      wishTitle: "脑子里有个离谱点子？交给我和 AI",
      wishSubtitle:
        "不管是一指秒玩的极限反应、魔性物理恶搞，还是 30 秒一局的微型肉鸽——去 X 置顶帖甩一句话，做出来直接把你写进卡带致谢。",
      wishCta: "去 X 抢下一格署名",
      followOnX: "100 款小游戏持续造坑中 · @chuhaignc",
    },
    playPage: {
      backToVault: "返回 100 格金库",
      slotLabel: "卡带编号",
      sampleNotice:
        "01 号首发预览卡带——正式游戏部署完成后，这里将直接全屏开玩。",
      launchGame: "全屏开玩",
      copyShareLink: "甩给朋友一起玩",
      copiedLink: "链接拿好了，快发给朋友",
      hoursLabel: "真实耗时",
      releaseLabel: "上线日期",
      toolsLabel: "幕后 AI",
      creditLabel: "创意署名",
      tagsLabel: "玩法标签",
      moreFromChallenge: "回去逛 100 格金库",
      wishNext: "去 X 抢下一格署名",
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
      builtBy: "@chuhaignc · 100 款 AI 小游戏持续造坑中",
    },
  },
  en: {
    seo: {
      homeTitle: "100 Free AI Mini-Games Online | Instant Browser Arcade",
      homeDescription:
        "Click once, lose an hour. Play free AI-built browser mini-games with zero downloads and zero signups—roll a random arcade drop or pitch the next cartridge on X.",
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
      playDescCta: "Zero downloads, zero signups—play fullscreen in your browser.",
    },
    nav: {
      featured: "Play First",
      vault: "100-Slot Vault",
      backstage: "Backstage",
      soundOn: "Mute arcade music & SFX",
      soundOff: "Play arcade music & SFX",
      switchLocaleLabel: "切换到中文",
    },
    hero: {
      headline: "100 Wild AI Mini-Games. Click Once, Lose an Hour.",
      headlineLine1: "100 Wild AI Mini-Games",
      headlineLine2: "Click once. Lose an hour.",
      subtext:
        "No downloads. No accounts. Just one builder and AI cramming 100 playable ideas into your browser—fair warning, don't open this five minutes before a meeting.",
      slotPrefix: "NO.",
      primaryCta: "Roll a Random Game",
      secondaryCta: "Raid the 100-Slot Vault",
      progressLine: "{unlocked} live now · {locked} mystery slots still locked",
      overclockLabel: "Arcade Heat",
    },
    featured: {
      title: "PLAY THESE FIRST",
      subtitle:
        "The fastest way into the rabbit hole. Pick a cartridge and jump straight in.",
      featuredBadge: "No. 01 Launch",
      playNow: "Play Now",
      shareCard: "Send to a Friend",
      copied: "Link copied",
      sampleTag: "Launch Preview",
      progressLabel: "Vault Progress",
      sealedRemaining: "{locked} more wild ideas on the way",
      openVaultModalCta: "Crack Open All 100 Slots",
      comingSoonTitle: "NO. {slot} Under Lock & Key",
      comingSoonDesc:
        "Tuning the next mechanic on the workbench. Tap to rattle the deadbolt.",
      comingSoonLockedToast:
        "Really locked! Pitch your weirdest twist on X to claim the next slot.",
      wishTileTitle: "Pick What Drops Next",
      wishTileDesc:
        "Drop your weirdest mechanic on X. If we ship it, your handle gets stamped on the cartridge.",
      wishCta: "Claim the Next Slot on X",
    },
    vault: {
      title: "The 100-Cartridge Vault",
      subtitle:
        "{unlocked} lit, {locked} still sealed down this corridor. Bookmark the vault and come back whenever you need a 2-minute escape.",
      openBoxCta: "View All 100 Slots",
      unlockedCountLabel: "Unlocked",
      progressBanner: "Vault progress · {locked} mystery slots left",
      lockedFeedbackPrefix: "NO.",
      lockedFeedbackSuffix: "is still sealed in the lab—pitch your idea on X to shape what's inside!",
      lockedLabel: "Sealed",
      milestoneLabel: "Milestone",
      halfwayLabel: "No. 50 Boss",
      finaleLabel: "No. 100 Finale",
      playBadge: "PLAY",
      modalTitle: "All 100 AI Mini-Games",
      modalSubtitle:
        "From Cartridge #01 to the #100 Finale—track every slot as it lights up.",
      modalShare: "Share Vault",
      modalCopied: "Copied",
      modalSettings: "Vault animation settings",
      disableOpenAnim: "Disable opening animation",
      modalClose: "Close vault wall",
      floatingBoxAria: "Open the 100 AI Mini-Games vault wall",
      floatingBoxHint: "Unbox",
      tunnelHint: "Drag to fly the vault · Hold to turbo-boost · Click any cartridge to inspect",
      tunnelPrev: "Back",
      tunnelNext: "Fly Forward",
      tunnelPause: "Pause",
      tunnelResume: "Resume",
      tunnelLockedDesc:
        "Still under seal. Every cartridge ships hand-tuned—pitch the next mechanic on X.",
      tunnelCloseFocus: "Back to Tunnel",
    },
    backstage: {
      title: "How One Builder Ships These With AI",
      subtitle:
        "No studio, no 40-person crew—just one builder, AI models, and oddball ideas. Every cartridge exposes its real build hours and exact stack.",
      hoursUnit: "hrs",
      wishTitle: "Got a Ridiculous Game Idea? Let's Build It.",
      wishSubtitle:
        "A chaotic physics toy, a 10-second reflex dare, or a tiny roguelike—drop one sentence on X. If it ships, your name goes right on the cartridge.",
      wishCta: "Pitch the Next Cartridge on X",
      followOnX: "Live Build Log · @chuhaignc",
    },
    playPage: {
      backToVault: "Back to the Vault",
      slotLabel: "Cartridge",
      sampleNotice:
        "Cartridge #01 preview slot—fullscreen launch goes live here as soon as the build deploys.",
      launchGame: "Play Fullscreen",
      copyShareLink: "Send to a Friend",
      copiedLink: "Copied—dare a friend",
      hoursLabel: "Build Time",
      releaseLabel: "Shipped On",
      toolsLabel: "AI Stack",
      creditLabel: "Idea Credit",
      tagsLabel: "Genres",
      moreFromChallenge: "Back to All 100 Cartridges",
      wishNext: "Claim the Next Slot on X",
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
      builtBy: "100 AI Mini-Games · Built solo by @chuhaignc",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
