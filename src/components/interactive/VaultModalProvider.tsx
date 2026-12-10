"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface VaultModalContextValue {
  isOpen: boolean;
  isUnwrapping: boolean;
  openWithBox: () => void;
  openImmediate: () => void;
  closeModal: () => void;
  completeUnwrap: () => void;
}

const VaultModalContext = createContext<VaultModalContextValue | null>(null);

export function VaultModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUnwrapping, setIsUnwrapping] = useState(false);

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

  const openWithBox = useCallback(() => {
    if (isOpen || isUnwrapping) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIsOpen(true);
      return;
    }
    setIsUnwrapping(true);
  }, [isOpen, isUnwrapping]);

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
      openWithBox,
      openImmediate,
      closeModal,
      completeUnwrap,
    }),
    [isOpen, isUnwrapping, openWithBox, openImmediate, closeModal, completeUnwrap]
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
