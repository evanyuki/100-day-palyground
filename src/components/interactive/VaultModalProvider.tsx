"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface VaultModalContextValue {
  isOpen: boolean;
  isUnwrapping: boolean;
  disableOpenAnim: boolean;
  openWithBox: () => void;
  openImmediate: () => void;
  closeModal: () => void;
  setDisableOpenAnim: (val: boolean) => void;
  completeUnwrap: () => void;
}

const VaultModalContext = createContext<VaultModalContextValue | null>(null);
const ANIM_PREF_KEY = "arcade_vault_disable_open_anim";
const ANIM_EVENT = "arcade-vault-anim-pref-change";

function subscribeAnimPref(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ANIM_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ANIM_EVENT, callback);
  };
}

function getAnimPrefSnapshot(): boolean {
  try {
    return localStorage.getItem(ANIM_PREF_KEY) === "1";
  } catch {
    return false;
  }
}

function getAnimPrefServerSnapshot(): boolean {
  return false;
}

export function VaultModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const disableOpenAnim = useSyncExternalStore(
    subscribeAnimPref,
    getAnimPrefSnapshot,
    getAnimPrefServerSnapshot
  );

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#calendar") {
        setIsOpen(true);
      }
    };
    const frameId = window.requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  const setDisableOpenAnim = useCallback((val: boolean) => {
    try {
      localStorage.setItem(ANIM_PREF_KEY, val ? "1" : "0");
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(ANIM_EVENT));
  }, []);

  const openWithBox = useCallback(() => {
    if (isOpen || isUnwrapping) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (disableOpenAnim || prefersReduced) {
      setIsOpen(true);
      return;
    }
    setIsUnwrapping(true);
  }, [disableOpenAnim, isOpen, isUnwrapping]);

  const completeUnwrap = useCallback(() => {
    setIsUnwrapping(false);
    setIsOpen(true);
  }, []);

  const openImmediate = useCallback(() => {
    setIsUnwrapping(false);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setIsUnwrapping(false);
    if (typeof window !== "undefined" && window.location.hash === "#calendar") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const value = useMemo<VaultModalContextValue>(
    () => ({
      isOpen,
      isUnwrapping,
      disableOpenAnim,
      openWithBox,
      openImmediate,
      closeModal,
      setDisableOpenAnim,
      completeUnwrap,
    }),
    [
      isOpen,
      isUnwrapping,
      disableOpenAnim,
      openWithBox,
      openImmediate,
      closeModal,
      setDisableOpenAnim,
      completeUnwrap,
    ]
  );

  return <VaultModalContext.Provider value={value}>{children}</VaultModalContext.Provider>;
}

export function useVaultModal(): VaultModalContextValue {
  const ctx = useContext(VaultModalContext);
  if (!ctx) {
    throw new Error("useVaultModal must be used within VaultModalProvider");
  }
  return ctx;
}
