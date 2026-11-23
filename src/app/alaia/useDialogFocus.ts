"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export type UseDialogFocusOptions = {
  onClose?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  /** Optional Space handler. Buttons and links keep their native behavior. */
  onSpace?: () => void;
  /** Element focused on mount. Falls back to the first focusable element. */
  initialFocusRef?: RefObject<HTMLElement | null>;
};

/**
 * Keyboard and focus behavior for Alaia overlays: initial focus, focus trap,
 * Escape, arrow navigation and an optional Space action.
 */
export function useDialogFocus({
  onClose,
  onPrevious,
  onNext,
  onSpace,
  initialFocusRef,
}: UseDialogFocusOptions) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef({
    onClose,
    onPrevious,
    onNext,
    onSpace,
    initialFocusRef,
  });

  useEffect(() => {
    optionsRef.current = {
      onClose,
      onPrevious,
      onNext,
      onSpace,
      initialFocusRef,
    };
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const initial =
      optionsRef.current.initialFocusRef?.current ??
      dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    initial?.focus();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const current = optionsRef.current;

      if (event.key === "Escape" && current.onClose) {
        event.preventDefault();
        current.onClose();
        return;
      }

      if (event.key === "ArrowLeft" && current.onPrevious) {
        event.preventDefault();
        current.onPrevious();
        return;
      }

      if (event.key === "ArrowRight" && current.onNext) {
        event.preventDefault();
        current.onNext();
        return;
      }

      if (
        event.key === " " &&
        current.onSpace &&
        !(event.target instanceof HTMLButtonElement) &&
        !(event.target instanceof HTMLAnchorElement)
      ) {
        event.preventDefault();
        current.onSpace();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
  }, []);

  return { dialogRef };
}