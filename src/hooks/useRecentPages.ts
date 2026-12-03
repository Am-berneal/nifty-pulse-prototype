import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "nifty-pulse:recent-pages";
const MAX_RECENT = 5;

function readStored(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((p) => typeof p === "string") : [];
  } catch {
    // localStorage can throw (private browsing, disabled storage, etc.) —
    // degrade to "no history" rather than crashing the app.
    return [];
  }
}

/**
 * Tracks the last few pages the user visited, persisted across sessions.
 * Surfaced in the command palette as default suggestions.
 */
export function useRecentPages() {
  const [recent, setRecent] = useState<string[]>(() => readStored());

  const recordVisit = useCallback((path: string) => {
    setRecent((prev) => {
      const next = [path, ...prev.filter((p) => p !== path)].slice(0, MAX_RECENT);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore write failures (quota, private mode, etc.)
      }
      return next;
    });
  }, []);

  // Keep in sync if localStorage changes in another tab.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) setRecent(readStored());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { recent, recordVisit };
}
