"use client";

import { useEffect, useRef } from "react";
import { Gift } from "@phosphor-icons/react";
import type { Material, Mesh, Object3D, Texture } from "three";
import { createGiftScene } from "@/components/vault/gift-box/giftScene";
import { cn } from "@/lib/cn";

interface ArcadeMysteryCubeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const BOX_COLOR = "#f5f1e6";
const RIBBON_COLOR = "#ffb000";

/**
 * Closed cream-and-amber gift, the same scene as the floating dock box,
 * scaled down for the vault modal progress cell.
 */
export function ArcadeMysteryCube({
  size = "md",
  className,
}: ArcadeMysteryCubeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const px = size === "sm" ? 84 : size === "lg" ? 128 : 104;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const canvas = document.createElement("canvas");
    canvas.className = "pointer-events-none block h-full w-full";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    let gift: ReturnType<typeof createGiftScene> | null = null;
    let raf = 0;
    let last = 0;
    let time = 1.4;
    let disposed = false;

    const showFallback = () => {
      const fallback = host.querySelector<HTMLElement>("[data-gift-fallback]");
      if (fallback) fallback.style.opacity = "1";
    };

    try {
      gift = createGiftScene({
        theme: "dark",
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        distance: 4.9,
        boxColor: BOX_COLOR,
        ribbonColor: RIBBON_COLOR,
      });
      gift.attach(canvas);
      const sizePx = Math.max(1, host.clientWidth || px);
      gift.resize(sizePx, sizePx);
      gift.idle(time, reduce ? 1 : 0);
      gift.render();
    } catch {
      gift = null;
      canvas.remove();
      showFallback();
    }

    const loop = (now: number) => {
      raf = 0;
      if (disposed || !gift || document.hidden) return;
      const dt = last ? Math.min(0.034, (now - last) / 1000) : 0;
      last = now;
      time += dt;
      gift.idle(time);
      gift.render();
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (disposed || raf || !gift || reduce || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        return;
      }
      startLoop();
    };

    document.addEventListener("visibilitychange", onVisibility);
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      if (!gift || disposed) return;
      const next = Math.max(1, Math.round(host.clientWidth));
      gift.resize(next, next);
      gift.render();
    });
    resizeObserver.observe(host);

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();

      if (gift) {
        gift.scene.traverse((object: Object3D) => {
          const mesh = object as Mesh;
          mesh.geometry?.dispose();
          const raw = mesh.material;
          const materials: Material[] = Array.isArray(raw)
            ? raw
            : raw
              ? [raw]
              : [];
          materials.forEach((material) => {
            Object.values(material).forEach((value: unknown) => {
              if (value && typeof value === "object" && "isTexture" in value) {
                (value as Texture).dispose();
              }
            });
            material.dispose();
          });
        });
        gift.scene.environment?.dispose();
        const renderer = gift.getRenderer();
        renderer?.dispose();
        renderer?.forceContextLoss();
      }
      canvas.remove();
    };
  }, [px]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("relative shrink-0", className)}
      style={{ width: px, height: px }}
    >
      <span
        data-gift-fallback
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-coin/50 bg-[#f5f1e6] text-amber-coin shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      >
        <Gift size={24} weight="duotone" />
      </span>
    </div>
  );
}
