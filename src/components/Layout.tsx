import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useToast } from "./Toast";
import CommandPalette from "./CommandPalette";
import { ROUTES } from "../routes";
import { useRecentPages } from "../hooks/useRecentPages";
import { useLiveTicker } from "../hooks/useLiveTicker";

const PRIMARY_NAV = ROUTES.filter((r) => r.inSidebar);

function navLinkClasses({ isActive }: { isActive: boolean }) {
  const base =
    "group relative flex items-center justify-center w-11 h-11 rounded-lg transition-all duration-150";
  return isActive
    ? `${base} bg-surface-container text-primary after:content-[''] after:absolute after:left-0 after:top-2 after:bottom-2 after:w-1 after:bg-primary after:rounded-r-full shadow-[0_0_12px_rgba(93,219,160,0.25)]`
    : `${base} text-on-surface-variant hover:bg-surface-container hover:text-on-surface`;
}

function Sidebar() {
  const { showToast } = useToast();
  return (
    <aside className="fixed left-0 top-0 h-full w-[4.5rem] bg-surface-container-lowest border-r border-surface-container flex flex-col justify-between items-center py-space-lg z-50">
      <div className="flex flex-col items-center gap-space-lg w-full">
        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container border border-surface-container-high">
          <span className="material-symbols-outlined text-primary text-xl">analytics</span>
        </div>
        <nav className="flex flex-col items-center gap-space-sm w-full px-space-xs">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.path} to={`/${item.path}`} className={navLinkClasses} title={item.title}>
              <span className="material-symbols-outlined text-xl group-hover:scale-105 transition-transform">
                {item.icon}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="flex flex-col items-center gap-space-md w-full px-space-xs">
        <NavLink
          to="/status"
          className="flex items-center justify-center w-11 h-11 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all"
          title="System Status"
        >
          <span className="material-symbols-outlined text-xl">monitor_heart</span>
        </NavLink>
        <button
          type="button"
          onClick={() => showToast("Support & docs center is coming soon")}
          className="flex items-center justify-center w-11 h-11 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all"
          title="Support & Docs"
        >
          <span className="material-symbols-outlined text-xl">help</span>
        </button>
        <div className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
      </div>
    </aside>
  );
}

function LiveStatusPill() {
  const secondsAgo = useLiveTicker();
  const label = secondsAgo <= 1 ? "Live · Updated just now" : `Live · Updated ${secondsAgo}s ago`;
  return (
    <NavLink
      to="/status"
      className="hidden xl:flex items-center gap-1.5 bg-surface-container-low border border-surface-container px-2.5 py-1.5 rounded-full hover:border-outline-variant transition-colors"
      title="View system status & incident history"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
      </span>
      <span className="font-label-code text-label-code uppercase tracking-wider text-on-surface tabular-nums">
        {label}
      </span>
    </NavLink>
  );
}

function PrototypeHonestyBanner() {
  return (
    <div className="w-full mb-space-md rounded-lg border border-outline-variant/60 bg-surface-container-low px-space-md py-2 flex items-center gap-space-sm flex-wrap">
      <span className="material-symbols-outlined text-on-surface-variant text-base shrink-0">info</span>
      <p className="font-body-sm text-[11px] text-on-surface-variant leading-snug">
        <strong className="text-on-surface font-semibold">This is a UI prototype.</strong> Dashboard
        and Watchlist prices / day-change % are real NSE figures (snapshot captured 3 Dec 2026,
        ~3:30 PM IST) — but confidence scores, RSI/pivot-style signals, alerts and the live ticker are
        still simulated, not a live feed. The one verified, real-world <em>code</em> piece is a small
        patch adding a query-box filter to the NSE screener in{" "}
        <a
          href="https://github.com/penzulo/vriddhi"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline font-medium"
        >
          penzulo/vriddhi
        </a>
        , an existing open-source project — built against its real code, not this app.{" "}
        <NavLink to="/execution-roadmap" className="text-primary hover:underline font-medium">
          Full breakdown of what's real vs. simulated →
        </NavLink>
      </p>
    </div>
  );
}

function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const isMac = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform);
  return (
    <header className="fixed top-0 left-[4.5rem] right-0 h-16 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-surface-container z-40 px-gutter-desktop">
      <div className="h-16 w-full flex items-center justify-between gap-space-lg">
        <div className="flex items-center gap-space-md shrink-0">
          <img alt="Nifty Pulse" className="h-7 w-auto object-contain" src="/assets/logo-wordmark.png" />
          <span className="hidden sm:inline-block ml-1 px-1.5 py-0.5 rounded-sm bg-surface-container-high border border-outline-variant font-label-code text-label-code uppercase tracking-wider text-primary">
            INTELLIGENCE v2.4
          </span>
        </div>
        <div className="hidden md:flex flex-1 max-w-2xl mx-auto justify-center">
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center w-full max-w-lg h-10 pl-10 pr-3 relative bg-surface-container-low border border-surface-container-high rounded-lg text-left hover:border-outline-variant transition-colors"
          >
            <span className="material-symbols-outlined absolute left-3 text-primary text-lg">auto_awesome</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant/70">
              Jump to any page...
            </span>
            <kbd className="ml-auto px-1.5 py-0.5 bg-surface-container-highest border border-outline-variant rounded font-label-code text-label-code text-on-surface-variant">
              {isMac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
        </div>
        <LiveStatusPill />
      </div>
    </header>
  );
}

export default function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { recordVisit } = useRecentPages();
  const location = useLocation();

  // Global Ctrl/Cmd+K shortcut, available from any page.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Track visits for the command palette's "Recently Visited" list.
  useEffect(() => {
    const path = location.pathname.replace(/^\//, "");
    if (path) recordVisit(path);
  }, [location.pathname, recordVisit]);

  return (
    <div className="bg-surface-container-lowest min-h-screen">
      <Sidebar />
      <div className="pl-[4.5rem]">
        <Header onOpenPalette={() => setPaletteOpen(true)} />
        <main className="relative pt-16 min-h-screen px-gutter-desktop pb-space-xl">
          <PrototypeHonestyBanner />
          <Outlet />
        </main>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
