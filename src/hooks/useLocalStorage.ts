"use client";

import { useEffect, useState } from "react";

/**
 * Generic localStorage-backed state hook.
 * SSR-safe: starts with `initialValue` on the server and during first
 * client render, then hydrates from localStorage right after mount.
 * This avoids the classic Next.js hydration mismatch warning.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage after mount (client only).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored) as T);
    } catch (err) {
      console.error(`useLocalStorage: failed to read "${key}"`, err);
    } finally {
      setHydrated(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Persist to localStorage whenever value changes, after hydration.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`useLocalStorage: failed to write "${key}"`, err);
    }
  }, [key, value, hydrated]);

  return [value, setValue, hydrated] as const;
}
