"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  siAnthropic,
  siCloudflare,
  siFigma,
  siGithub,
  siGooglegemini,
  siHtml5,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siWebassembly,
  siWebgl,
} from "simple-icons";
import type { Dictionary } from "@/data/i18n";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";

interface BackstageStackMosaicProps {
  dict: Dictionary;
}

interface MosaicToolCell {
  r: number;
  c: number;
  name: string;
  path: string;
}

const COLS = 11;
const ROWS = 6;

const LOGO_CELLS: readonly MosaicToolCell[] = [
  { r: 0, c: 1, name: "Claude", path: siAnthropic.path },
  { r: 0, c: 5, name: "Gemini", path: siGooglegemini.path },
  { r: 0, c: 8, name: "Next.js", path: siNextdotjs.path },
  { r: 1, c: 0, name: "TypeScript", path: siTypescript.path },
  { r: 1, c: 3, name: "Tailwind CSS", path: siTailwindcss.path },
  { r: 1, c: 7, name: "Three.js", path: siThreedotjs.path },
  { r: 1, c: 10, name: "WebGL", path: siWebgl.path },
  { r: 2, c: 1, name: "HTML5 Canvas", path: siHtml5.path },
  { r: 2, c: 9, name: "React", path: siReact.path },
  { r: 3, c: 0, name: "Vite", path: siVite.path },
  { r: 3, c: 10, name: "Node.js", path: siNodedotjs.path },
  { r: 4, c: 2, name: "Vercel", path: siVercel.path },
  { r: 4, c: 5, name: "Cloudflare", path: siCloudflare.path },
  { r: 4, c: 8, name: "GitHub", path: siGithub.path },
  { r: 5, c: 1, name: "Figma", path: siFigma.path },
  { r: 5, c: 6, name: "WebAssembly", path: siWebassembly.path },
];

const LOGO_LOOKUP = new Map<string, MosaicToolCell>(
  LOGO_CELLS.map((cell) => [`${cell.r}:${cell.c}`, cell])
);

const isTextZone = (r: number, c: number) => r >= 2 && r <= 3 && c >= 2 && c <= 8;

const cellHash = (r: number, c: number) => {
  const h = Math.sin(r * 127.1 + c * 311.7) * 43758.5453;
  return h - Math.floor(h);
};

export function BackstageStackMosaic({ dict }: BackstageStackMosaicProps) {
  const reduceMotion = useReducedMotion();
  const { playHoverTick } = useSoundEngine();

  return (
    <div className="relative w-full">
      {/* Desktop / Tablet (md+): Iconic 11x6 scattered mosaic framing the centered headline & subtitle */}
      <div className="relative hidden md:block">
        <div
          className="grid gap-2.5 lg:gap-3.5"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: ROWS * COLS }).map((_, idx) => {
            const r = Math.floor(idx / COLS);
            const c = idx % COLS;
            const logo = LOGO_LOOKUP.get(`${r}:${c}`);
            const inTextZone = isTextZone(r, c);
            const showAmbientTile = !inTextZone && cellHash(r, c) > 0.36;

            if (inTextZone) {
              return <div key={idx} className="aspect-square" aria-hidden="true" />;
            }

            if (logo) {
              return (
                <motion.div
                  key={idx}
                  title={logo.name}
                  onMouseEnter={playHoverTick}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: (r + c) * 0.024,
                    ease: "easeOut",
                  }}
                  className="group flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-panel text-ink-secondary shadow-sm transition-colors duration-200 hover:border-amber-coin/55 hover:bg-panel-elevated hover:text-amber-coin lg:rounded-2xl"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-label={logo.name}
                    role="img"
                    className="h-[44%] w-[44%] fill-current transition-transform duration-200 group-hover:scale-110"
                  >
                    <path d={logo.path} />
                  </svg>
                </motion.div>
              );
            }

            if (!showAmbientTile) {
              return <div key={idx} className="aspect-square" aria-hidden="true" />;
            }

            return (
              <motion.div
                key={idx}
                aria-hidden="true"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: (r + c) * 0.024,
                  ease: "easeOut",
                }}
                className="aspect-square rounded-xl border border-white/[0.04] bg-panel/45 lg:rounded-2xl"
              />
            );
          })}
        </div>

        {/* Centered Headline + Concise Copy inside the open 7x2 cutout */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
        >
          <div className="pointer-events-auto max-w-[36rem] lg:max-w-[42rem]">
            <h2 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl xl:text-5xl">
              {dict.backstage.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-relaxed text-ink-secondary lg:text-base">
              {dict.backstage.subtitle}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Mobile (< md): Clean stacked heading and 4-col tool tile mosaic */}
      <div className="space-y-6 md:hidden">
        <div className="text-left">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.backstage.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {dict.backstage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {LOGO_CELLS.slice(0, 12).map((logo) => (
            <div
              key={logo.name}
              title={logo.name}
              className="flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-panel text-ink-secondary"
            >
              <svg
                viewBox="0 0 24 24"
                aria-label={logo.name}
                role="img"
                className="h-6 w-6 fill-current"
              >
                <path d={logo.path} />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
