import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../routes";
import { useRecentPages } from "../hooks/useRecentPages";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

function fuzzyMatch(query: string, target: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  return target.toLowerCase().includes(q);
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { recent, recordVisit } = useRecentPages();

  const results = useMemo(() => {
    if (!query.trim()) {
      // No query yet: show recently visited pages first, most recent first.
      const recentRoutes = recent
        .map((path) => ROUTES.find((r) => r.path === path))
        .filter((r): r is NonNullable<typeof r> => Boolean(r));
      const rest = ROUTES.filter((r) => !recent.includes(r.path));
      return [...recentRoutes, ...rest];
    }
    return ROUTES.filter((r) => fuzzyMatch(query, r.title) || fuzzyMatch(query, r.path));
  }, [query, recent]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      // Focus after the open animation's first paint.
      const id = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  function go(path: string) {
    recordVisit(path);
    navigate(`/${path}`);
    onClose();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) go(target.path);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl mx-4 rounded-xl border border-surface-container-high bg-surface-container-low shadow-2xl overflow-hidden np-card-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-space-sm px-space-md border-b border-surface-container-high">
          <span className="material-symbols-outlined text-on-surface-variant text-lg">search</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a page..."
            className="w-full h-12 bg-transparent outline-none font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60"
          />
          <kbd className="px-1.5 py-0.5 bg-surface-container-highest border border-outline-variant rounded font-label-code text-label-code text-on-surface-variant">
            Esc
          </kbd>
        </div>

        {!query.trim() && recent.length > 0 && (
          <p className="px-space-md pt-space-sm font-label-code text-[9px] text-on-surface-variant uppercase tracking-wider">
            Recently Visited
          </p>
        )}

        <ul className="max-h-80 overflow-y-auto py-space-xs">
          {results.length === 0 && (
            <li className="px-space-md py-space-sm font-body-sm text-body-sm text-on-surface-variant">
              No pages match "{query}"
            </li>
          )}
          {results.map((route, i) => (
            <li key={route.path}>
              <button
                type="button"
                onClick={() => go(route.path)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`w-full flex items-center gap-space-sm px-space-md py-space-sm text-left transition-colors ${
                  i === activeIndex ? "bg-surface-container text-on-surface" : "text-on-surface-variant"
                }`}
              >
                <span className="material-symbols-outlined text-lg text-primary">{route.icon}</span>
                <span className="font-body-sm text-body-sm">{route.title}</span>
                <span className="ml-auto font-label-code text-[10px] text-on-surface-variant">/{route.path}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
