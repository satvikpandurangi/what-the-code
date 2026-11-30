import { useEffect, useState } from "react";

export function readStored<T>(
  key: string,
  fallback: T,
  valid: (value: unknown) => value is T,
): T {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "null");
    return valid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}
export function notify(message: string) {
  window.dispatchEvent(new CustomEvent("wtc-notice", { detail: message }));
}
export function saveStored(key: string, value: unknown) {
  try {
    const serialized = JSON.stringify(value);
    if (localStorage.getItem(key) === serialized) return;
    localStorage.setItem(key, serialized);
    window.dispatchEvent(
      new CustomEvent("wtc-storage", { detail: { key, value } }),
    );
  } catch {
    notify(
      "Browser storage is unavailable or full. Changes will last for this session only.",
    );
  }
}
export function useSaved<T>(
  key: string,
  fallback: T,
  valid: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => readStored(key, fallback, valid));
  useEffect(() => {
    const sync = (event: Event) => {
      const detail = (event as CustomEvent<{ key: string; value: unknown }>)
        .detail;
      if (detail.key === key && valid(detail.value)) setValue(detail.value);
    };
    window.addEventListener("wtc-storage", sync);
    return () => window.removeEventListener("wtc-storage", sync);
  }, [key, valid]);
  useEffect(() => {
    saveStored(key, value);
  }, [key, value]);
  return [value, setValue] as const;
}
export const isString = (x: unknown): x is string => typeof x === "string";
export const isBoolean = (x: unknown): x is boolean => typeof x === "boolean";
export const isNumber = (x: unknown): x is number =>
  typeof x === "number" && Number.isFinite(x);
export const isStringArray = (x: unknown): x is string[] =>
  Array.isArray(x) && x.every(isString);
export const isNumberArray = (x: unknown): x is number[] =>
  Array.isArray(x) && x.every(isNumber);
export const isStringRecord = (x: unknown): x is Record<string, string> =>
  !!x &&
  typeof x === "object" &&
  !Array.isArray(x) &&
  Object.values(x).every(isString);
export async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    notify("Copied to clipboard.");
  } catch {
    notify("Clipboard is unavailable. Select the text and copy it manually.");
  }
}

// Gives both existing and new overlays the same keyboard and focus behavior.
export function useOverlayAccessibility() {
  useEffect(() => {
    const previous = new Map<HTMLElement, HTMLElement | null>();
    const selector =
      'button:not(:disabled), input, textarea, select, a[href], [tabindex="0"]';
    const update = () => {
      const dialogs = [
        ...document.querySelectorAll<HTMLElement>('[role="dialog"]'),
      ];
      for (const [dialog, trigger] of previous) {
        if (!dialog.isConnected) {
          previous.delete(dialog);
          trigger?.focus();
        }
      }
      for (const dialog of dialogs)
        if (!previous.has(dialog)) {
          previous.set(dialog, document.activeElement as HTMLElement | null);
          dialog.querySelector<HTMLElement>(selector)?.focus();
        }
      document.body.style.overflow = dialogs.length ? "hidden" : "";
    };
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    update();
    const key = (event: KeyboardEvent) => {
      const dialogs = [
        ...document.querySelectorAll<HTMLElement>('[role="dialog"]'),
      ];
      const dialog = dialogs[dialogs.length - 1];
      if (!dialog) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        dialog
          .querySelector<HTMLElement>("[data-close], .modal-close")
          ?.click();
      }
      if (event.key === "Tab") {
        const items = [
          ...dialog.querySelectorAll<HTMLElement>(selector),
        ].filter((x) => x.getClientRects().length);
        const first = items[0],
          last = items[items.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first ||
            !dialog.contains(document.activeElement))
        ) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", key, true);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", key, true);
      document.body.style.overflow = "";
    };
  }, []);
}
