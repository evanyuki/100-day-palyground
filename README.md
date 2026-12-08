# 100-Day AI Arcade (`game.qifanai.com`)

100 天 AI 制作小游戏挑战活动页（Next.js App Router + Tailwind CSS v4 + Motion + WebGL2 + Web Audio）。

## 核心特性

- **街机视觉系统**：深碳黑机台底色 + 投币琥珀金 (`#FFB000`) 单一核心强调色
- **全原生自研动效**：原生 WebGL2 透视网格背景（离屏自动休眠）、机械翻页计数器、磁性按钮、3D 倾角卡带、纯 Web Audio 街机微动音效、桌面 `PLAY ↗` 跟随光标
- **100 天街机盲盒日历**：支持右下角盲盒拆盒弹窗与主页 100 天全景墙、里程碑跨列 Boss 格（DAY 10/25/50/75/100）、未解锁盲盒水平摇晃 + 闷响 + 倒计时栏联动
- **中英双语与 SEO**：URL 级双语路由 (`/zh`、`/en`)、`hreflang`、`canonical`、动态 `sitemap.xml` / `robots.txt`、`CollectionPage` + `VideoGame` JSON-LD、首页与 `/[locale]/play/[slug]` 动态 OG 分享图

## 本地开发

```bash
pnpm install
pnpm dev
```

访问 `http://localhost:3000`（自动按语言引导至 `/zh` 或 `/en`）。

## 2 分钟日更一款新游戏

1. 将当天游戏封面放到 `public/games/day-02.jpg`（或 `.webp`，建议 `16:10` / `16:9`）。
2. 在 `src/data/games.ts` 的 `RAW_GAMES` 数组中追加一条游戏记录，填写 `day`、`slug`、`playUrl`（游戏外链）、中英文标题与卖点、玩法标签、AI 工具与开发耗时。
3. 提交并部署后，以下内容全部自动同步：
   - 首屏计数器更新为最新 `DAY XX / 100`
   - 精选 Bento 自动填补右侧槽位（`featured: true`）
   - 百日盲盒墙自动解锁对应实体卡带
   - 幕后统计数据、`sitemap.xml` 与 `/[locale]/play/[slug]` 动态 OG 图自动生成

## 环境变量

复制 `.env.example` 为 `.env.local`：

```env
NEXT_PUBLIC_SITE_URL=https://game.qifanai.com
```
