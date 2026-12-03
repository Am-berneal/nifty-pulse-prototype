import { useMemo, useState } from "react";
import { useToast } from "../components/Toast";
import { TIMELINE_NODES, WATCHLIST, type WatchlistRow } from "../data/watchlist";

const FILTER_PILLS = ["All (21)", "Bullish (12)", "Bearish (6)", "Alerts Active (19)"];

function TelemetryBar() {
  const { showToast } = useToast();
  return (
    <div className="relative z-10 mb-space-lg flex flex-wrap items-center justify-between gap-space-md rounded-xl bg-surface-container-low/75 p-space-md shadow-sm backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-space-md">
        <div className="flex items-center gap-space-xs font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">
          <span className="text-primary font-semibold">NIFTY PULSE</span>
          <span>/</span>
          <span className="text-on-surface">WATCHLIST & LIVING TIMELINE ALERTS</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-surface-container-high px-2.5 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="font-label-code text-label-code uppercase tracking-widest text-primary font-semibold">
            WEBSOCKET LIVE · 18MS
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-space-xs">
        <div className="flex items-center gap-1.5 rounded-lg bg-surface-container px-2.5 py-1 font-label-numeric text-label-numeric">
          <span className="text-on-surface-variant">Tracked:</span>
          <span className="text-on-surface font-semibold">21</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-surface-container px-2.5 py-1 font-label-numeric text-label-numeric">
          <span className="text-on-surface-variant">Active Nodes:</span>
          <span className="text-primary font-semibold">6</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-surface-container px-2.5 py-1 font-label-numeric text-label-numeric">
          <span className="text-on-surface-variant">Fired Today:</span>
          <span className="text-primary font-semibold">3</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-surface-container-high px-2.5 py-1 font-label-numeric text-label-numeric">
          <span className="text-on-surface-variant">Confluence:</span>
          <span className="text-primary font-semibold">79.2%</span>
          <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
        </div>
        <button
          type="button"
          onClick={() => showToast("Signal trigger simulated — check the timeline")}
          title="Click to test live alert pulse animation"
          className="flex items-center gap-1 rounded-lg bg-primary/15 border border-primary/40 px-2.5 py-1 font-label-code text-label-code text-primary hover:bg-primary/25 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-xs">bolt</span>
          <span>SIMULATE SIGNAL TRIGGER</span>
        </button>
      </div>
    </div>
  );
}

const BELL_TEXT_CLASS: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};
const BELL_DOT_CLASS: Record<string, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
};

function WatchlistRowCard({ row }: { row: WatchlistRow }) {
  const [bellOn, setBellOn] = useState(true);
  return (
    <div className="group relative flex items-center justify-between rounded-xl bg-surface-container-low/90 px-space-md py-2.5 transition-all hover:bg-surface-container hover:shadow-md">
      <div className="flex items-center gap-space-md min-w-0">
        <div className="flex flex-col min-w-[105px]">
          <div className="flex items-center gap-1.5">
            <span className="font-headline-sm text-headline-sm font-bold text-on-surface">{row.ticker}</span>
            <span className="font-label-code text-[10px] text-primary">NSE</span>
          </div>
          <div className="flex items-center gap-1 font-label-numeric text-[11px]">
            <span className="text-on-surface font-medium">{row.price}</span>
            <span className={`${row.changeColor} font-semibold`}>{row.change}</span>
          </div>
        </div>
        <div className="hidden sm:block h-7 w-20 shrink-0">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 80 28">
            <path d={row.sparkPath} fill="none" stroke={row.sparkColor} strokeLinecap="round" strokeWidth={1.8} />
            <circle cx={80} cy={Number(row.sparkPath.trim().split(" ").slice(-1)[0])} fill={row.sparkColor} r={2.5} />
          </svg>
        </div>
      </div>
      <div className="flex items-center gap-space-md shrink-0">
        <div className="flex flex-col items-end">
          <span
            className={`rounded ${row.signalBg} px-2 py-0.5 font-label-code text-[10px] font-bold tracking-wider ${row.signalTextCls}`}
          >
            {row.signalLabel}
          </span>
          <div className="mt-1 flex items-center gap-1">
            {row.dots.map((d, i) => (
              <span key={i} className={`h-1.5 w-1.5 rounded-full ${d}`} />
            ))}
          </div>
        </div>
        {row.confVal && (
          <div className="relative flex h-8 w-8 items-center justify-center shrink-0">
            <svg className="h-8 w-8 -rotate-90" viewBox="0 0 32 32">
              <circle cx={16} cy={16} fill="none" r={13} stroke="#362245" strokeWidth={2.5} />
              <circle
                cx={16}
                cy={16}
                fill="none"
                r={13}
                stroke={row.confColor ?? "#5ddba0"}
                strokeDasharray={81.6}
                strokeDashoffset={row.confDashoffset ?? "0"}
                strokeLinecap="round"
                strokeWidth={2.5}
              />
            </svg>
            <span className={`absolute font-label-code text-[10px] font-bold ${row.confTextCls}`}>{row.confVal}</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setBellOn((v) => !v)}
          title={row.bellTitle}
          className={
            "relative flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-high shadow-sm hover:scale-105 active:scale-95 transition-all duration-200 " +
            (bellOn ? BELL_TEXT_CLASS[row.bellColor] ?? "text-primary" : "text-on-surface-variant")
          }
        >
          <span className="material-symbols-outlined text-lg transition-transform duration-200">
            {bellOn ? "notifications_active" : "notifications_off"}
          </span>
          {bellOn && (
            <span
              className={`indicator-dot absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${BELL_DOT_CLASS[row.bellColor] ?? "bg-primary"}`}
            />
          )}
        </button>
      </div>
    </div>
  );
}

function TimelineNodeCard({ node }: { node: (typeof TIMELINE_NODES)[number] }) {
  const [on, setOn] = useState(node.switchOn);
  const switchBg = on ? (node.switchColor === "secondary" ? "bg-secondary" : "bg-primary") : "bg-surface-variant";
  const knobBg = on ? (node.switchColor === "secondary" ? "bg-on-secondary" : "bg-on-primary") : "bg-on-surface-variant";
  return (
    <div className={`timeline-node animate-pop-settle relative flex items-start gap-4 ${node.muted ? "opacity-75 hover:opacity-100 transition-opacity" : ""}`}>
      <div className="absolute -left-[27px] sm:-left-[31px] top-4 flex h-6 w-6 items-center justify-center transition-transform hover:scale-125">
        {node.pulsing && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
        )}
        <span
          className={`relative flex h-3.5 w-3.5 rounded-full ${node.dotColor} ring-4 ring-background`}
          style={node.dotGlow ? { boxShadow: `0 0 8px ${node.dotGlow}` } : undefined}
        />
      </div>
      <div
        className={
          "flex-1 rounded-xl p-space-md shadow-md backdrop-blur-md border cursor-pointer transition-all hover:bg-surface-container duration-200 " +
          (node.pulsing ? "bg-surface-container-low/95 border-primary/40" : "bg-surface-container-low/95 border-transparent hover:border-surface-container-highest") +
          (node.muted ? " bg-surface-container-low/60" : "")
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-space-xs">
          <div className="flex items-center gap-2">
            <span className={`rounded px-2 py-0.5 font-label-code text-label-code font-bold ${node.tagClass}`}>
              {node.tagLabel}
            </span>
            <span className="font-label-numeric text-[11px] text-on-surface-variant">{node.timeLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOn((v) => !v)}
              title={on ? "Alert Rule is active" : "Alert is Paused"}
              className={`slider-toggle flex h-5 w-9 cursor-pointer items-center rounded-full ${switchBg} p-0.5 shadow-sm transition-colors duration-250 ease-in-out`}
            >
              <div
                className={`slider-knob h-4 w-4 rounded-full ${knobBg} shadow-sm transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "translate-x-4" : "translate-x-0"}`}
              />
            </button>
            <button type="button" className="text-on-surface-variant hover:text-on-surface hover:scale-110 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-base">edit</span>
            </button>
            <button type="button" className="text-on-surface-variant hover:text-error hover:scale-110 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-base">delete</span>
            </button>
          </div>
        </div>
        <div className="mt-1 font-body-md text-body-md text-on-surface">
          <span className={`font-headline-sm text-headline-sm font-bold ${node.tickerColor}`}>{node.ticker}</span>
          <span className="text-on-surface-variant"> — </span>
          <span>{node.condition}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-container-lowest/80 px-3 py-1.5 font-label-code text-[11px]">
          <div className={`flex items-center gap-1.5 ${node.footerLeftClass}`}>
            {node.footerLeftIcon && <span className="material-symbols-outlined text-sm">{node.footerLeftIcon}</span>}
            <span>{node.footerLeftText}</span>
          </div>
          <div className={node.footerRightClass || "text-on-surface-variant"}>{node.footerRight}</div>
        </div>
      </div>
    </div>
  );
}

function NewAlertDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { showToast } = useToast();
  return (
    <div
      className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "max-h-[20rem] opacity-100" : "max-h-0 opacity-0"}`}
    >
      <div className="rounded-xl border border-primary/30 bg-surface-container-low/95 p-space-md shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
          <div className="flex items-center gap-2 font-headline-sm text-headline-sm text-on-surface font-semibold">
            <span className="material-symbols-outlined text-primary text-xl">add_alert</span>
            <span>Quick Armed Alert Rule Formulation</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-7 w-7 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
        <div className="mt-space-md grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
          <div>
            <label className="block font-label-code text-[10px] text-on-surface-variant mb-1 uppercase tracking-wider">
              Asset / Symbol
            </label>
            <input
              className="w-full h-9 rounded-lg bg-surface-container-lowest border border-surface-container-high px-3 font-headline-sm text-xs text-primary focus:outline-none focus:border-primary uppercase font-bold"
              defaultValue="RELIANCE"
            />
          </div>
          <div>
            <label className="block font-label-code text-[10px] text-on-surface-variant mb-1 uppercase tracking-wider">
              Trigger Condition
            </label>
            <select className="w-full h-9 rounded-lg bg-surface-container-lowest border border-surface-container-high px-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary">
              <option>Bullish 15M + 1H Alignment</option>
              <option>Multi-Timeframe 4/4 Confluence</option>
              <option>Bollinger Band Squeeze Breakout</option>
              <option>Bearish Support Breach</option>
            </select>
          </div>
          <div>
            <label className="block font-label-code text-[10px] text-on-surface-variant mb-1 uppercase tracking-wider">
              Confidence Cutoff
            </label>
            <div className="flex items-center gap-2 h-9">
              <input className="w-full accent-primary bg-surface-container" max={95} min={70} type="range" defaultValue={88} />
              <span className="font-label-numeric text-xs font-semibold text-primary">≥88%</span>
            </div>
          </div>
        </div>
        <div className="mt-space-md flex items-center justify-between pt-space-xs">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer font-label-code text-xs text-on-surface">
              <input defaultChecked className="rounded border-outline-variant text-primary focus:ring-0" type="checkbox" />
              <span>Telegram</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer font-label-code text-xs text-on-surface">
              <input defaultChecked className="rounded border-outline-variant text-primary focus:ring-0" type="checkbox" />
              <span>Sound Ping</span>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded-lg font-label-code text-xs text-on-surface-variant hover:text-on-surface transition-colors">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                showToast("Alert armed — RELIANCE rule is now live");
                onClose();
              }}
              className="px-4 py-1.5 rounded-lg bg-primary font-label-code text-xs font-bold text-on-primary shadow-sm hover:scale-105 active:scale-95 transition-all"
            >
              ARM ALERT STREAM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyStatePrimer({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="mt-space-sm rounded-xl bg-surface-container-low/75 p-space-md shadow-sm backdrop-blur-md">
      <div className="flex items-center justify-between pb-space-xs">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-base">lightbulb</span>
          <span className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            Custom Alerts Primer & Empty State Reference
          </span>
        </div>
        <span className="rounded bg-surface-container px-2 py-0.5 font-label-code text-label-code text-on-surface-variant">
          FEATURE PREVIEW
        </span>
      </div>
      <div className="mt-3 flex flex-col items-center justify-center rounded-xl bg-surface-container-lowest/70 px-space-lg py-space-xl text-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <svg className="h-full w-full overflow-visible text-primary" viewBox="0 0 100 100">
            <path d="M 22 24 A 40 40 0 0 1 78 24" fill="none" opacity={0.4} stroke="currentColor" strokeDasharray="3 4" strokeLinecap="round" strokeWidth={1.5} />
            <path d="M 12 16 A 55 55 0 0 1 88 16" fill="none" opacity={0.25} stroke="currentColor" strokeDasharray="4 6" strokeLinecap="round" strokeWidth={1.5} />
            <path
              d="M 50 16 C 45 16 41 20 41 25 L 41 32 C 34 37 30 46 30 57 L 27 68 L 73 68 L 70 57 C 70 46 66 37 59 32 L 59 25 C 59 20 55 16 50 16 Z"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth={2}
            />
            <path d="M 45 68 C 45 72 47 75 50 75 C 53 75 55 72 55 68" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={2} />
            <path d="M 20 48 C 16 52 16 58 20 62" fill="none" opacity={0.5} stroke="currentColor" strokeLinecap="round" strokeWidth={1.5} />
            <path d="M 80 48 C 84 52 84 58 80 62" fill="none" opacity={0.5} stroke="currentColor" strokeLinecap="round" strokeWidth={1.5} />
          </svg>
        </div>
        <h3 className="mt-space-sm font-headline-md text-headline-md font-bold text-on-surface">No alerts yet?</h3>
        <p className="mt-1 max-w-md font-body-sm text-body-sm text-on-surface-variant">
          Set one up to get notified the moment a signal changes across Nifty 500. Tailor conditions by volume surges,
          multi-timeframe breakouts, or hedge thresholds.
        </p>
        <button
          type="button"
          onClick={onCreate}
          className="mt-space-md flex items-center gap-2 rounded-full bg-surface-container-high px-4 py-2 font-label-numeric text-label-numeric font-semibold text-primary hover:bg-surface-variant active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-base">add</span>
          Create your first alert
        </button>
      </div>
    </div>
  );
}

export default function Watchlist() {
  const { showToast } = useToast();
  const [activePill, setActivePill] = useState(FILTER_PILLS[0]);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return WATCHLIST;
    return WATCHLIST.filter(
      (r) => r.ticker.toLowerCase().includes(q) || r.signalLabel.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div className="relative w-full overflow-hidden pt-space-md">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 right-12 h-80 w-80 rounded-full bg-secondary-container/20 blur-[140px]" />

      <TelemetryBar />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="flex flex-col gap-space-md lg:col-span-5">
          <div className="rounded-xl bg-surface-container-low/80 p-space-md shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between pb-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-xl">dataset</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">My Watchlist</h2>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 font-label-code text-label-code font-bold text-primary">
                  21 STOCKS
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => showToast("Sort by confluence is coming soon")}
                  title="Sort by Confluence"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">swap_vert</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast("Dense view toggle is coming soon")}
                  title="Dense View Toggle"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">view_headline</span>
                </button>
              </div>
            </div>
            <div className="relative mt-space-xs flex items-center">
              <span className="material-symbols-outlined pointer-events-none absolute left-3 text-on-surface-variant text-base">
                search
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 w-full rounded-lg bg-surface-container-lowest pl-9 pr-4 font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none"
                placeholder="Filter symbols, signals, timeframes..."
                type="text"
              />
            </div>
            <div className="mt-space-sm flex flex-wrap gap-1.5 pt-space-xs">
              {FILTER_PILLS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActivePill(p)}
                  className={
                    "rounded-full px-3 py-1 font-label-code text-label-code transition-colors " +
                    (activePill === p
                      ? "bg-primary font-semibold text-on-primary"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high")
                  }
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-space-xs">
            {rows.map((row) => (
              <WatchlistRowCard key={row.ticker} row={row} />
            ))}
            {rows.length === 0 && (
              <p className="text-center font-body-sm text-body-sm text-on-surface-variant py-space-lg">
                No symbols match “{search}”.
              </p>
            )}
          </div>

          <div className="mt-space-xs flex items-center gap-space-sm">
            <button
              type="button"
              onClick={() => showToast("Add-ticker search is coming soon")}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-surface-container-low/80 py-2.5 font-label-numeric text-label-numeric font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-all"
            >
              <span className="material-symbols-outlined text-primary text-base">add_circle</span>
              Add Ticker to Watchlist
            </button>
            <button
              type="button"
              onClick={() => showToast("Watchlist CSV export is coming soon")}
              title="Export Watchlist Data"
              className="flex items-center justify-center rounded-xl bg-surface-container-low/80 px-4 py-2.5 font-label-code text-label-code text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all"
            >
              <span className="material-symbols-outlined text-base">file_download</span>
              <span className="ml-1 hidden sm:inline">CSV</span>
            </button>
          </div>

          <div className="rounded-xl bg-surface-container-lowest/60 p-space-md">
            <div className="flex items-center justify-between font-label-code text-label-code text-on-surface-variant">
              <span>PORTFOLIO MOMENTUM DELTA</span>
              <span className="text-primary font-bold">+1.48σ</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
              <div className="h-full w-[78%] rounded-full bg-primary" />
            </div>
            <div className="mt-2 flex justify-between font-label-code text-[10px] text-on-surface-variant">
              <span>16 of 21 Stocks Above 20 EMA</span>
              <span>Zero Severe Divergence</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-space-md lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-space-md rounded-xl bg-surface-container-low/80 p-space-md shadow-sm backdrop-blur-md">
            <div className="flex items-center gap-space-sm">
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                className="animate-breathing-glow group flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 shadow-md shadow-primary/25 hover:scale-[1.03] active:scale-[0.98] transition-transform duration-200"
              >
                <span className="material-symbols-outlined text-on-primary font-bold text-lg transition-transform duration-300">
                  add_alarm
                </span>
                <span className="font-headline-sm text-headline-sm font-bold text-on-primary">+ New Alert</span>
              </button>
              <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1 font-label-code text-label-code text-on-surface-variant">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>Telegram Bot: Armed</span>
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-surface-container p-1">
              <button type="button" className="rounded-md bg-surface-container-high px-3 py-1 font-label-code text-label-code font-semibold text-primary">
                Timeline (6)
              </button>
              <button
                type="button"
                onClick={() => showToast("Trigger log is coming soon")}
                className="rounded-md px-3 py-1 font-label-code text-label-code text-on-surface-variant hover:text-on-surface transition-colors"
              >
                Trigger Log (24h)
              </button>
              <button
                type="button"
                onClick={() => showToast("Archived alerts are coming soon")}
                className="rounded-md px-3 py-1 font-label-code text-label-code text-on-surface-variant hover:text-on-surface transition-colors"
              >
                Archived
              </button>
            </div>
          </div>

          <NewAlertDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

          <div className="relative pl-6 sm:pl-8">
            <div className="absolute left-2.5 sm:left-3.5 top-4 bottom-8 w-[2px] bg-gradient-to-b from-primary via-secondary to-surface-variant rounded-full overflow-visible">
              <div className="timeline-shimmer-packet" />
            </div>
            <div className="flex flex-col gap-space-lg">
              {TIMELINE_NODES.map((node) => (
                <TimelineNodeCard key={node.id} node={node} />
              ))}
            </div>
          </div>

          <EmptyStatePrimer onCreate={() => setDrawerOpen(true)} />
        </div>
      </div>
    </div>
  );
}
