"use client";

import { cn } from "@/lib/cn";

interface ArcadeMysteryCubeProps {
  size?: "sm" | "md" | "lg";
  popping?: boolean;
  shaking?: boolean;
  className?: string;
}

/**
 * Pure-CSS 3D isometric arcade mystery crate with Coin-Op Amber ribbon bands
 * and hinged top lid. Uses CSS keyframes for continuous motion (zero WAAPI errors).
 */
export function ArcadeMysteryCube({
  size = "md",
  popping = false,
  shaking = false,
  className,
}: ArcadeMysteryCubeProps) {
  const dims =
    size === "sm"
      ? { box: 40, half: 20, lidH: 10 }
      : size === "lg"
        ? { box: 84, half: 42, lidH: 20 }
        : { box: 54, half: 27, lidH: 13 };

  return (
    <div
      className={cn("relative inline-flex items-center justify-center select-none", className)}
      style={{
        width: dims.box * 1.35,
        height: dims.box * 1.35,
        perspective: 600,
      }}
    >
      {/* Warm ambient amber glow beneath crate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-amber-coin/25 blur-lg"
      />

      {/* Floating ambient pixel sparkles */}
      <span
        aria-hidden="true"
        className="animate-cube-sparkle pointer-events-none absolute left-1 top-1 h-1.5 w-1.5 rounded-[1px] bg-amber-coin"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "0.75s" }}
        className="animate-cube-sparkle pointer-events-none absolute right-1 top-2.5 h-1 w-1 rounded-[1px] bg-ink"
      />

      {/* Isometric cube assembly */}
      <div
        style={{
          width: dims.box,
          height: dims.box,
          transformStyle: "preserve-3d",
          transform: "rotateX(-24deg) rotateY(34deg)",
        }}
        className={cn(
          "relative",
          shaking ? "animate-cube-rattle" : "animate-cube-float"
        )}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[4px] border border-amber-coin/45 bg-gradient-to-b from-[#1e2436] to-[#111521]"
          style={{ transform: `translateZ(${dims.half}px)` }}
        >
          <span className="absolute inset-y-0 left-1/2 w-[22%] -translate-x-1/2 bg-amber-coin shadow-[0_0_12px_rgba(255,176,0,0.6)]" />
          <span className="absolute inset-x-0 top-1/2 h-[18%] -translate-y-1/2 bg-amber-coin/85" />
        </div>

        {/* Right face */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[4px] border border-amber-coin/30 bg-gradient-to-b from-[#151a28] to-[#0c0f18]"
          style={{ transform: `rotateY(90deg) translateZ(${dims.half}px)` }}
        >
          <span className="absolute inset-y-0 left-1/2 w-[22%] -translate-x-1/2 bg-amber-coin/80" />
          <span className="absolute inset-x-0 top-1/2 h-[18%] -translate-y-1/2 bg-amber-coin/65" />
        </div>

        {/* Left face */}
        <div
          className="absolute inset-0 rounded-[4px] border border-white/10 bg-[#101420]"
          style={{ transform: `rotateY(-90deg) translateZ(${dims.half}px)` }}
        />

        {/* Back face */}
        <div
          className="absolute inset-0 rounded-[4px] border border-white/10 bg-[#0d1019]"
          style={{ transform: `rotateY(180deg) translateZ(${dims.half}px)` }}
        />

        {/* Inner golden glow seam visible during charge / pop */}
        {(shaking || popping) && (
          <div
            className="absolute inset-0 rounded-[4px] bg-amber-coin blur-xs"
            style={{ transform: `rotateX(90deg) translateZ(${dims.half - 2}px)` }}
          />
        )}

        {/* Hinged top lid that pops open during unwrap */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transition: "transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease-out",
            transform: popping
              ? `translateY(${-dims.box * 0.95}px) rotateX(38deg) rotateZ(-16deg)`
              : "translateY(0px)",
            opacity: popping ? 0 : 1,
          }}
        >
          {/* Top face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[4px] border border-amber-coin/70 bg-gradient-to-br from-[#2b3248] to-[#171c2b]"
            style={{ transform: `rotateX(90deg) translateZ(${dims.half}px)` }}
          >
            <span className="absolute inset-y-0 left-1/2 w-[24%] -translate-x-1/2 bg-amber-coin" />
            <span className="absolute inset-x-0 top-1/2 h-[24%] -translate-y-1/2 bg-amber-coin" />
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-ink shadow-[0_0_8px_#FFB000]" />
          </div>

          {/* Front lip rim */}
          <div
            className="absolute inset-x-[-2px] top-0 rounded-t-[3px] border border-amber-coin/55 bg-[#23293d]"
            style={{
              height: dims.lidH,
              transform: `translateZ(${dims.half + 1.5}px)`,
            }}
          >
            <span className="absolute inset-y-0 left-1/2 w-[22%] -translate-x-1/2 bg-amber-coin" />
          </div>
        </div>
      </div>
    </div>
  );
}
