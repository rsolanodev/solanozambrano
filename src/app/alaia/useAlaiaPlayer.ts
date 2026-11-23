"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PlayerItem = {
  id: string;
};

type PlayerHistoryState = {
  alaiaPlayer: true;
  item: string;
};

export type UseAlaiaPlayerOptions = {
  /** Called inside the open gesture, before the overlay is painted. */
  onOpen?: (index: number) => void;
  /** Called inside the navigation gesture, after the circular index resolves. */
  onChange?: (index: number) => void;
  onClose?: () => void;
};

export type UseAlaiaPlayerResult<T extends PlayerItem> = {
  openIndex: number | null;
  currentItem: T | null;
  isOpen: boolean;
  openPlayer: (index: number, trigger?: HTMLElement | null) => void;
  closePlayer: (options?: { skipHistory?: boolean }) => void;
  move: (delta: number) => void;
};

/**
 * Shared overlay state for Alaia apps: open/close, circular navigation, URL
 * hash + history, scroll lock and focus restoration. It knows nothing about
 * audio, video or signs.
 */
export function useAlaiaPlayer<T extends PlayerItem>(
  items: readonly T[],
  options: UseAlaiaPlayerOptions = {}
): UseAlaiaPlayerResult<T> {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openIndexRef = useRef<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const itemsRef = useRef(items);
  const optionsRef = useRef(options);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    optionsRef.current = options;
  });

  const openPlayer = useCallback(
    (index: number, trigger?: HTMLElement | null) => {
      const item = itemsRef.current[index];
      if (!item) return;

      if (trigger) triggerRef.current = trigger;
      setOpenIndex(index);
      openIndexRef.current = index;
      optionsRef.current.onOpen?.(index);

      if (typeof window === "undefined") return;
      const state: PlayerHistoryState = { alaiaPlayer: true, item: item.id };
      const hash = `#${item.id}`;
      if (window.history.state?.alaiaPlayer) {
        window.history.replaceState(state, "", hash);
      } else {
        window.history.pushState(state, "", hash);
      }
    },
    []
  );

  const closePlayer = useCallback(
    (closeOptions?: { skipHistory?: boolean }) => {
      setOpenIndex(null);
      openIndexRef.current = null;
      optionsRef.current.onClose?.();

      if (closeOptions?.skipHistory || typeof window === "undefined") return;
      if (window.history.state?.alaiaPlayer) {
        window.history.back();
      } else {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    },
    []
  );

  const move = useCallback((delta: number) => {
    const current = openIndexRef.current;
    if (current === null) return;

    const total = itemsRef.current.length;
    if (total === 0) return;

    const nextIndex = (current + delta + total) % total;
    const item = itemsRef.current[nextIndex];
    if (!item) return;

    setOpenIndex(nextIndex);
    openIndexRef.current = nextIndex;
    optionsRef.current.onChange?.(nextIndex);

    if (typeof window !== "undefined") {
      window.history.replaceState(
        { alaiaPlayer: true, item: item.id } satisfies PlayerHistoryState,
        "",
        `#${item.id}`
      );
    }
  }, []);

  useEffect(() => {
    if (openIndex === null && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex]);

  useEffect(() => {
    const handlePopState = () => {
      if (openIndexRef.current !== null) {
        closePlayer({ skipHistory: true });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [closePlayer]);

  return {
    openIndex,
    currentItem: openIndex === null ? null : (items[openIndex] ?? null),
    isOpen: openIndex !== null,
    openPlayer,
    closePlayer,
    move,
  };
}