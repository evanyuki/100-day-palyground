"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Gift } from "@phosphor-icons/react";
import * as THREE from "three";
import { createGiftScene } from "./giftScene";
import { createOpening, OPEN_END, TIMES } from "./opening";

export type GiftBoxMode = "closed" | "opening" | "open";

export interface FloatingGiftBoxProps {
  mode: GiftBoxMode;
  children?: ReactNode;
  theme?: "dark" | "light";
  boxColor?: string;
  ribbonColor?: string;
  label: string;
  hint: string;
  onTriggerOpen: () => void;
  onTriggerHover?: () => void;
  onPop?: () => void;
  onReveal?: () => void;
  onBackdropClick?: () => void;
  modalAriaLabelledBy?: string;
}

interface GiftEngine {
  open: () => void;
  openImmediate: () => void;
  reset: () => void;
}

const DISTANCE = 6.6;

const INITIAL_HIDDEN_STYLE = {
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
} as const;

const rise = (k: number) => {
  const v = Math.min(1, Math.max(0, k));
  const base = v * v * v * (v * (v * 6 - 15) + 10);
  const settle =
    v > 0.62 ? 0.045 * Math.sin(Math.PI * Math.min(1, (v - 0.62) / 0.38)) : 0;
  return base + settle;
};

const smooth = (k: number) => {
  const v = Math.min(1, Math.max(0, k));
  return v * v * (3 - 2 * v);
};

export function FloatingGiftBox({
  mode,
  children,
  theme = "dark",
  boxColor = "#f5f1e6",
  ribbonColor = "#ffb000",
  label,
  hint,
  onTriggerOpen,
  onTriggerHover,
  onPop,
  onReveal,
  onBackdropClick,
  modalAriaLabelledBy,
}: FloatingGiftBoxProps) {
  const dockAnchorRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLSpanElement>(null);

  const engineRef = useRef<GiftEngine | null>(null);
  const modeRef = useRef<GiftBoxMode>(mode);
  const callbacksRef = useRef({ onPop, onReveal });

  useEffect(() => {
    callbacksRef.current = { onPop, onReveal };
  }, [onPop, onReveal]);

  useEffect(() => {
    modeRef.current = mode;
    const engine = engineRef.current;
    if (!engine) return;
    if (mode === "opening") {
      engine.open();
    } else if (mode === "open") {
      engine.openImmediate();
    } else {
      engine.reset();
    }
  }, [mode]);

  useEffect(() => {
    const dockAnchor = dockAnchorRef.current;
    const stage = stageRef.current;
    const backdrop = backdropRef.current;
    const content = contentRef.current;
    if (!dockAnchor || !stage || !backdrop || !content) return undefined;

    let disposed = false;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    type GiftSceneInstance = ReturnType<typeof createGiftScene>;
    type OpeningInstance = ReturnType<typeof createOpening>;

    let gift: GiftSceneInstance | null = null;
    let opening: OpeningInstance | null = null;

    const canvas = document.createElement("canvas");
    canvas.className = "pointer-events-none block h-full w-full";
    canvas.setAttribute("aria-hidden", "true");
    stage.appendChild(canvas);

    try {
      gift = createGiftScene({
        theme,
        pixelRatio,
        distance: DISTANCE,
        boxColor,
        ribbonColor,
      });
      gift.attach(canvas);
      opening = createOpening(gift);
    } catch {
      gift = null;
      opening = null;
      if (fallbackRef.current) {
        fallbackRef.current.style.opacity = "1";
      }
    }

    let raf = 0;
    let last = 0;
    let idleTime = 0;
    let openTime = -1;
    let poppedNotified = false;
    let tabVisible = !document.hidden;
    let state: GiftBoxMode = "closed";

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const layoutDock = () => {
      const rect = dockAnchor.getBoundingClientRect();
      const size = Math.max(1, Math.round(rect.width));
      stage.style.left = `${rect.left}px`;
      stage.style.top = `${rect.top}px`;
      stage.style.width = `${size}px`;
      stage.style.height = `${size}px`;
      stage.style.zIndex = "40";
      stage.style.opacity = "1";
      stage.style.visibility = "visible";

      if (!gift || !opening) return;
      gift.getRenderer().setSize(size, size, false);
      const frame = { x: 0, y: 0, size };
      opening.start({
        width: size,
        height: size,
        time: idleTime,
        from: frame,
        to: frame,
        center: [size / 2, size / 2],
        tiles: [],
      });
      opening.renderIdle(idleTime);
    };

    const showRevealFrame = (t: number) => {
      const bgAlpha = smooth(t / 0.45);
      backdrop.style.opacity = bgAlpha.toFixed(3);
      backdrop.style.visibility = "visible";

      const k = (t - TIMES.pop - 0.12) / 0.85;
      if (k > 0) {
        const scale = 0.08 + 0.92 * rise(k);
        const fade = smooth(k / 0.3);
        content.style.visibility = "visible";
        content.style.transformOrigin = "50% 48%";
        content.style.opacity = fade.toFixed(3);
        content.style.transform = `scale(${scale.toFixed(4)})`;
      } else {
        content.style.opacity = "0";
        content.style.visibility = "hidden";
      }

      const canvasAlpha = 1 - smooth((t - TIMES.pop - 0.75) / 0.3);
      stage.style.opacity = canvasAlpha.toFixed(3);
    };

    const finishOpen = (notifyReveal: boolean) => {
      stopLoop();
      state = "open";
      backdrop.style.opacity = "1";
      backdrop.style.visibility = "visible";
      backdrop.style.pointerEvents = "auto";

      content.style.opacity = "1";
      content.style.transform = "";
      content.style.visibility = "visible";
      content.style.pointerEvents = "auto";

      stage.style.opacity = "0";
      stage.style.visibility = "hidden";

      if (notifyReveal) {
        callbacksRef.current.onReveal?.();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (disposed || !tabVisible || !gift || !opening) return;

      const dt = last ? Math.min(0.034, (now - last) / 1000) : 0;
      last = now;

      if (state === "closed") {
        idleTime += reduce ? 0 : dt;
        opening.renderIdle(idleTime);
        if (!reduce) {
          raf = requestAnimationFrame(loop);
        }
        return;
      }

      if (state === "opening") {
        openTime += dt;
        const t = Math.min(openTime, OPEN_END + 0.1);
        opening.render(Math.min(t, OPEN_END));
        showRevealFrame(t);

        if (!poppedNotified && t >= TIMES.pop) {
          poppedNotified = true;
          callbacksRef.current.onPop?.();
        }

        if (t >= OPEN_END + 0.1) {
          finishOpen(true);
          return;
        }
        raf = requestAnimationFrame(loop);
      }
    };

    const startLoop = () => {
      if (disposed || raf || !tabVisible || !gift || !opening || state === "open") {
        return;
      }
      last = 0;
      if (state === "closed" && reduce) {
        opening.renderIdle(idleTime);
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const open = () => {
      if (state === "opening" || state === "open") return;
      if (!gift || !opening || reduce) {
        finishOpen(true);
        return;
      }

      stopLoop();
      const rect = dockAnchor.getBoundingClientRect();
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);

      const from = {
        x: rect.left,
        y: rect.top,
        size: Math.max(1, rect.width),
      };
      const toSize = Math.min(460, vw * 0.9, vh * 0.72);
      const to = {
        x: (vw - toSize) / 2,
        y: (vh - toSize) / 2,
        size: toSize,
      };

      stage.style.left = "0px";
      stage.style.top = "0px";
      stage.style.width = `${vw}px`;
      stage.style.height = `${vh}px`;
      stage.style.zIndex = "60";
      stage.style.opacity = "1";
      stage.style.visibility = "visible";

      backdrop.style.opacity = "0";
      backdrop.style.visibility = "visible";
      backdrop.style.pointerEvents = "auto";

      content.style.opacity = "0";
      content.style.visibility = "hidden";
      content.style.pointerEvents = "none";

      gift.getRenderer().setSize(vw, vh, false);
      opening.start({
        width: vw,
        height: vh,
        time: idleTime,
        from,
        to,
        center: [vw / 2, vh / 2],
        tiles: [],
      });

      state = "opening";
      openTime = 0;
      poppedNotified = false;
      // Render frame 0 synchronously so resizing the WebGL drawing buffer never flickers blank
      opening.render(0);
      showRevealFrame(0);
      startLoop();
    };

    const openImmediate = () => {
      if (state === "open") return;
      finishOpen(false);
    };

    const reset = () => {
      if (state === "closed") return;
      stopLoop();
      state = "closed";
      openTime = -1;
      poppedNotified = false;

      backdrop.style.opacity = "0";
      backdrop.style.visibility = "hidden";
      backdrop.style.pointerEvents = "none";

      content.style.opacity = "0";
      content.style.transform = "";
      content.style.visibility = "hidden";
      content.style.pointerEvents = "none";

      if (gift && opening) {
        opening.reset();
        layoutDock();
        startLoop();
      }
    };

    engineRef.current = { open, openImmediate, reset };

    const handleResize = () => {
      if (state === "closed") {
        layoutDock();
      }
    };

    const handleVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (!tabVisible) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(dockAnchor);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Initial visual state
    backdrop.style.opacity = "0";
    backdrop.style.visibility = "hidden";
    backdrop.style.pointerEvents = "none";
    content.style.opacity = "0";
    content.style.visibility = "hidden";
    content.style.pointerEvents = "none";

    if (modeRef.current === "open") {
      finishOpen(false);
    } else {
      layoutDock();
      if (gift && opening) {
        opening
          .warm()
          .catch(() => {})
          .then(() => {
            if (disposed) return;
            if (state === "closed") {
              if (modeRef.current === "opening") {
                open();
              } else if (modeRef.current === "open") {
                finishOpen(false);
              } else {
                startLoop();
              }
            }
          });
      }
    }

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      engineRef.current = null;

      if (gift && opening) {
        opening.dispose();
        gift.scene.traverse((object: THREE.Object3D) => {
          const mesh = object as THREE.Mesh;
          mesh.geometry?.dispose();
          const rawMat = mesh.material;
          const materials = Array.isArray(rawMat)
            ? rawMat
            : rawMat
              ? [rawMat]
              : [];
          materials.forEach((material: THREE.Material) => {
            Object.values(material).forEach((value: unknown) => {
              if (value && typeof value === "object" && "isTexture" in value) {
                (value as THREE.Texture).dispose();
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
  }, [theme, boxColor, ribbonColor]);

  return (
    <>
      {/* WebGL Stage: docked at bottom-right when closed, full-viewport during fly-to-center unwrap */}
      <div
        ref={stageRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40"
      />

      {/* Bottom-Right Dock Anchor & Accessible Click Trigger */}
      <div
        ref={dockAnchorRef}
        className="pointer-events-none fixed bottom-1.5 right-1.5 z-[41] flex h-[140px] w-[140px] items-center justify-center sm:bottom-2.5 sm:right-2.5 sm:h-[180px] sm:w-[180px]"
      >
        {mode === "closed" && (
          <button
            type="button"
            aria-label={label}
            onMouseEnter={onTriggerHover}
            onClick={onTriggerOpen}
            className="group pointer-events-auto relative flex h-[68%] w-[68%] cursor-pointer flex-col items-center justify-end rounded-[28%] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-coin"
          >
            {/* Graceful icon fallback if WebGL is unavailable */}
            <span
              ref={fallbackRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-coin/50 bg-panel/95 text-amber-coin shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              <Gift size={24} weight="duotone" />
            </span>

            <span className="translate-y-2 rounded-full border border-amber-coin/45 bg-void/85 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-amber-coin backdrop-blur-md shadow-[0_8px_22px_rgba(0,0,0,0.75)] transition-all duration-200 group-hover:translate-y-1.5 group-hover:border-amber-coin group-hover:bg-amber-coin group-hover:text-void">
              {hint}
            </span>
          </button>
        )}
      </div>

      {/* Blurred Dark Backdrop (fades in smoothly during Bezier flight) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        style={INITIAL_HIDDEN_STYLE}
        onClick={() => {
          if (mode === "open") onBackdropClick?.();
        }}
        className="fixed inset-0 z-50 bg-void/85 backdrop-blur-lg"
      />

      {/* Modal Container (scales out of the 170-sparkle pop burst with spring settle) */}
      <div
        ref={contentRef}
        role={mode === "open" ? "dialog" : undefined}
        aria-modal={mode === "open" ? true : undefined}
        aria-labelledby={mode === "open" ? modalAriaLabelledBy : undefined}
        aria-hidden={mode !== "open"}
        style={INITIAL_HIDDEN_STYLE}
        onClick={() => {
          if (mode === "open") onBackdropClick?.();
        }}
        className="fixed inset-0 z-[55] flex items-center justify-center overflow-y-auto p-3 sm:p-6"
      >
        {mode !== "closed" ? children : null}
      </div>
    </>
  );
}

export default FloatingGiftBox;
