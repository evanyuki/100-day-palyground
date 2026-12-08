"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createArcadeBgm, type ArcadeBgmController } from "@/lib/arcade-bgm";

interface SoundEngineValue {
  enabled: boolean;
  toggle: () => void;
  playHoverTick: () => void;
  playClick: () => void;
  playLocked: () => void;
  playCoinUnlock: () => void;
}

const SoundEngineContext = createContext<SoundEngineValue | null>(null);
const STORAGE_KEY = "arcade_sound_enabled";
const SOUND_EVENT = "arcade-sound-pref-change";

function subscribeSoundPref(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SOUND_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SOUND_EVENT, callback);
  };
}

function getSoundPrefSnapshot(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getSoundPrefServerSnapshot(): boolean {
  return false;
}

export function SoundEngineProvider({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(
    subscribeSoundPref,
    getSoundPrefSnapshot,
    getSoundPrefServerSnapshot
  );
  const ctxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<ArcadeBgmController | null>(null);
  const lastHoverAtRef = useRef(0);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const startBgmWithContext = useCallback((ctx: AudioContext) => {
    if (!bgmRef.current) {
      bgmRef.current = createArcadeBgm(ctx);
    }
    bgmRef.current.setDucked(document.hidden);
    bgmRef.current.start();
  }, []);

  const playClickRaw = useCallback((ctx: AudioContext) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(659.25, now); // E5
    osc.frequency.exponentialRampToValueAtTime(392.0, now + 0.032); // G4

    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.042);
  }, []);

  const toggle = useCallback(() => {
    const next = !getSoundPrefSnapshot();
    try {
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      // Ignore storage failures
    }
    window.dispatchEvent(new Event(SOUND_EVENT));

    if (next) {
      const ctx = ensureContext();
      if (ctx) {
        playClickRaw(ctx);
        startBgmWithContext(ctx);
      }
    } else {
      bgmRef.current?.stop();
    }
  }, [ensureContext, playClickRaw, startBgmWithContext]);

  // Sync BGM playback across reloads (unlock on first gesture if persisted ON) and tab visibility
  useEffect(() => {
    if (!enabled) {
      bgmRef.current?.stop();
      return;
    }

    const tryStart = () => {
      if (!getSoundPrefSnapshot()) return;
      const ctx = ensureContext();
      if (!ctx) return;
      if (ctx.state === "running") {
        startBgmWithContext(ctx);
      } else {
        ctx
          .resume()
          .then(() => {
            if (getSoundPrefSnapshot()) {
              startBgmWithContext(ctx);
            }
          })
          .catch(() => {});
      }
    };

    const handleVisibility = () => {
      bgmRef.current?.setDucked(document.hidden);
    };

    if (ctxRef.current?.state === "running") {
      startBgmWithContext(ctxRef.current);
    }

    window.addEventListener("pointerdown", tryStart, { once: true, passive: true });
    window.addEventListener("keydown", tryStart, { once: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointerdown", tryStart);
      window.removeEventListener("keydown", tryStart);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [enabled, ensureContext, startBgmWithContext]);

  const playHoverTick = useCallback(() => {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastHoverAtRef.current < 65) return;
    lastHoverAtRef.current = nowMs;

    const ctx = ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const jitter = 0.97 + Math.random() * 0.06;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1046.5 * jitter, now); // C6 harmonic tick
    osc.frequency.exponentialRampToValueAtTime(587.33 * jitter, now + 0.018);

    filter.type = "highpass";
    filter.frequency.setValueAtTime(520, now);

    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.024);
  }, [enabled, ensureContext]);

  const playClick = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;
    playClickRaw(ctx);
  }, [enabled, ensureContext, playClickRaw]);

  const playLocked = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(174.61, now); // F3
    osc.frequency.exponentialRampToValueAtTime(87.31, now + 0.095); // F2

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, now);

    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.115);
  }, [enabled, ensureContext]);

  const playCoinUnlock = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [783.99, 1046.5]; // G5 -> C6 harmonious arcade fifth

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.06, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  }, [enabled, ensureContext]);

  // Clean up BGM and AudioContext on unmount
  useEffect(() => {
    return () => {
      bgmRef.current?.stop();
      bgmRef.current = null;
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const value = useMemo<SoundEngineValue>(
    () => ({
      enabled,
      toggle,
      playHoverTick,
      playClick,
      playLocked,
      playCoinUnlock,
    }),
    [enabled, toggle, playHoverTick, playClick, playLocked, playCoinUnlock]
  );

  return <SoundEngineContext.Provider value={value}>{children}</SoundEngineContext.Provider>;
}

export function useSoundEngine(): SoundEngineValue {
  const ctx = useContext(SoundEngineContext);
  if (!ctx) {
    throw new Error("useSoundEngine must be used within SoundEngineProvider");
  }
  return ctx;
}
