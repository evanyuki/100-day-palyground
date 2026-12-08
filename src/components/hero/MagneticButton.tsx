"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  onClick,
  className,
  ariaLabel,
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.45 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduceMotion ? undefined : { x, y }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-amber-coin px-6 py-3.5 text-sm font-bold text-void shadow-[0_10px_30px_rgba(255,176,0,0.28)] transition-colors hover:bg-amber-coin-hover active:bg-amber-coin-pressed sm:text-base",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
