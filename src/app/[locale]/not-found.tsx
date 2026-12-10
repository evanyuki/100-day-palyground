import Link from "next/link";
import { ArrowLeft, LockKey } from "@phosphor-icons/react/dist/ssr";

export default function LocaleNotFound() {
  return (
    <section className="flex flex-1 items-center justify-center px-4 pt-24 pb-16">
      <div className="max-w-md rounded-2xl border border-white/12 bg-panel p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-coin/15 text-amber-coin">
          <LockKey size={24} weight="duotone" />
        </span>
        <p className="mt-4 font-mono text-xs font-bold tracking-widest text-amber-coin">
          SLOT LOCKED · 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-ink">这一格还没拆封</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          这张卡带还没上线，或者链接已搬家——先回大厅挑一款 3 秒开玩的小游戏吧。
        </p>
        <p className="mt-1.5 text-xs text-ink-muted">
          This cartridge isn&apos;t unboxed yet. Head back to the arcade and jump into a live game.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/zh"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-coin px-4 py-2 text-xs font-bold text-void transition-colors hover:bg-amber-coin-hover"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>回大厅立刻开玩</span>
          </Link>
          <Link
            href="/en"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-void px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-amber-coin/50"
          >
            <span>Play in English</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
