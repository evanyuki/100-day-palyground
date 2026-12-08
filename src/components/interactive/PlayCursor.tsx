"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

interface PlayCursorProps {
  label: string;
}

export function PlayCursor({ label }: PlayCursorProps) {
  const reduceMotion = useReducedMotion();
  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 520, damping: 36, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 520, damping: 36, mass: 0.35 });

  useEffect(() => {
    if (reduceMotion) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEligible(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!eligible || reduceMotion) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX + 14);
      rawY.set(e.clientY + 14);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const inPlayCard = Boolean(target?.closest('[data-cursor="play"]'));
      const inNestedControl = Boolean(target?.closest('[data-cursor="default"]'));
      setVisible(inPlayCard && !inNestedControl);
    };

    const handleLeaveWindow = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeaveWindow);
    };
  }, [eligible, reduceMotion, rawX, rawY]);

  if (!eligible || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 select-none"
      style={{ x, y }}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.72,
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-1 rounded-lg border border-void/40 bg-amber-coin px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-void shadow-[0_8px_24px_rgba(255,176,0,0.38)]">
        <span>{label}</span>
        <ArrowUpRight size={14} weight="bold" />
      </div>
    </motion.div>
  );
}
