import { ArrowUpRight, Sparkle } from "@phosphor-icons/react/dist/ssr";
import type { Dictionary } from "@/data/i18n";
import { SITE_CONFIG } from "@/data/site";
import { BackstageStackMosaic } from "@/components/backstage/BackstageStackMosaic";
import { GlyphStream } from "@/components/ui/GlyphStream";

interface BackstageSectionProps {
  dict: Dictionary;
}

export function BackstageSection({ dict }: BackstageSectionProps) {
  return (
    <section
      id="backstage"
      className="scroll-mt-20 border-t border-white/8 bg-void py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cta-6 inspired 11x6 AI & Engineering Toolstack Mosaic */}
        <BackstageStackMosaic dict={dict} />

        {/* Wish Pool Conversion Panel -> X Thread with interactive GlyphStream */}
        <GlyphStream
          colors={["rgba(255, 176, 0, 0.42)", "rgba(255, 90, 23, 0.2)"]}
          glyphColor="rgba(255, 228, 140, 0.9)"
          characters="NO01100ARCADEAI+*#$"
          cellSize={14}
          thickness={0.62}
          trailLength={0.9}
          autoplay
          autoplaySpeed={0.72}
          idleDelay={1.8}
          intro
          splash
          layer="under"
          className="mt-14 rounded-2xl border border-amber-coin/35 bg-gradient-to-br from-panel-elevated via-panel to-void sm:mt-16 lg:mt-20"
        >
          <div className="flex flex-col items-start justify-between gap-7 p-6 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl [text-shadow:0_2px_18px_rgba(9,11,16,0.92)]">
              <div className="inline-flex items-center gap-2 rounded-lg border border-amber-coin/30 bg-void/75 px-3 py-1 font-mono text-xs font-semibold text-amber-coin backdrop-blur-sm">
                <Sparkle size={14} weight="duotone" />
                <span>{dict.backstage.followOnX}</span>
              </div>
              <h3 className="mt-3.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {dict.backstage.wishTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {dict.backstage.wishSubtitle}
              </p>
            </div>

            <a
              href={SITE_CONFIG.creator.wishPoolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-amber-coin px-6 py-3.5 text-sm font-bold text-void shadow-[0_10px_28px_rgba(255,176,0,0.28)] transition-colors hover:bg-amber-coin-hover active:scale-[0.98] sm:text-base"
            >
              <span>{dict.backstage.wishCta}</span>
              <ArrowUpRight size={18} weight="bold" />
            </a>
          </div>
        </GlyphStream>
      </div>
    </section>
  );
}
