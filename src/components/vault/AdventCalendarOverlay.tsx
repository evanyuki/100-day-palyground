"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ShareNetwork, X } from "@phosphor-icons/react";
import type { GameEntry } from "@/data/games";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/data/site";
import { useSoundEngine } from "@/components/interactive/SoundEngineProvider";
import { useVaultModal } from "@/components/interactive/VaultModalProvider";
import { VaultGrid } from "@/components/vault/VaultGrid";
import {
  FloatingGiftBox,
  type GiftBoxMode,
} from "@/components/vault/gift-box/GiftBox";
import { cn } from "@/lib/cn";
import { VAULT_PHASES, type VaultPhase } from "@/lib/vault-layout";

interface AdventCalendarOverlayProps {
  locale: Locale;
  dict: Dictionary;
  games: readonly GameEntry[];
}

export function AdventCalendarOverlay({
  locale,
  dict,
  games,
}: AdventCalendarOverlayProps) {
  const { isOpen, isUnwrapping, openWithBox, closeModal, completeUnwrap } = useVaultModal();
  const { playHoverTick, playClick, playCoinUnlock } = useSoundEngine();

  const [activeQuarter, setActiveQuarter] = useState<VaultPhase["id"]>("q1");
  const [copied, setCopied] = useState(false);

  const gamesBySlot = useMemo(() => {
    const map = new Map<number, GameEntry>();
    for (const g of games) map.set(g.number, g);
    return map;
  }, [games]);

  // Close modal with Escape key & lock background scroll when open or unwrapping
  useEffect(() => {
    if (!isOpen && !isUnwrapping) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isUnwrapping, closeModal]);

  const handleShareCalendar = async () => {
    playClick();
    try {
      const shareUrl = `${window.location.origin}/${locale}#calendar`;
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const selectedPhaseObj =
    VAULT_PHASES.find((phase) => phase.id === activeQuarter) ?? VAULT_PHASES[0];

  const giftMode: GiftBoxMode = isUnwrapping
    ? "opening"
    : isOpen
      ? "open"
      : "closed";

  return (
    <FloatingGiftBox
      mode={giftMode}
      theme="dark"
      boxColor="#f5f1e6"
      ribbonColor="#ffb000"
      label={dict.vault.floatingBoxAria}
      hint={dict.vault.floatingBoxHint}
      modalAriaLabelledBy="vault-modal-title"
      onTriggerHover={playHoverTick}
      onTriggerOpen={() => {
        playClick();
        openWithBox();
      }}
      onPop={playCoinUnlock}
      onReveal={completeUnwrap}
      onBackdropClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/14 bg-panel shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Modal top bar: title, share, close */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="font-mono text-xs font-semibold text-amber-coin">
              NO. 01 - 100
            </p>
            <h2
              id="vault-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {dict.vault.modalTitle}
            </h2>
            <p className="mt-1 text-xs text-ink-secondary sm:text-sm">
              {dict.vault.modalSubtitle}
            </p>
          </div>

          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareCalendar}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/12 bg-void px-3 text-xs font-semibold text-ink transition-colors hover:border-amber-coin/50 hover:text-amber-coin"
            >
              {copied ? (
                <Check size={14} weight="bold" className="text-amber-coin" />
              ) : (
                <ShareNetwork size={14} weight="bold" />
              )}
              <span>{copied ? dict.vault.modalCopied : dict.vault.modalShare}</span>
            </button>

            <button
              type="button"
              aria-label={dict.vault.modalClose}
              onClick={() => {
                playClick();
                closeModal();
              }}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-void text-ink-secondary transition-colors hover:border-white/25 hover:text-ink"
            >
              <X size={16} weight="bold" />
            </button>
          </div>
        </div>

        {/* Quarter Switcher inside modal so all 100 slots fit crisply */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-void/60 px-5 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {VAULT_PHASES.map((phase) => (
              <button
                key={phase.id}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveQuarter(phase.id);
                }}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1 font-mono text-xs font-semibold transition-colors",
                  activeQuarter === phase.id
                    ? "bg-amber-coin text-void"
                    : "border border-white/10 bg-panel text-ink-secondary hover:border-white/25 hover:text-ink"
                )}
              >
                NO. {phase.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-ink-secondary">
            {dict.vault.unlockedCountLabel}:{" "}
            <strong className="text-amber-coin">{games.length}</strong> / 100
          </span>
        </div>

        {/* Calendar Grid Viewport */}
        <div className="max-h-[68vh] overflow-y-auto p-4 sm:p-6">
          <VaultGrid
            phases={[selectedPhaseObj]}
            gamesBySlot={gamesBySlot}
            locale={locale}
            dict={dict}
            compact
          />
        </div>
      </div>
    </FloatingGiftBox>
  );
}
