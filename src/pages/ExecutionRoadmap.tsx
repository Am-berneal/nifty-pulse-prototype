import { useEffect, useState } from "react";

type Status = "Not Started" | "Prototyped" | "In Progress" | "Done";

const STATUS_CLASSES: Record<Status, string> = {
  "Not Started": "bg-on-surface-variant/15 text-on-surface-variant",
  Prototyped: "bg-primary/15 text-primary",
  "In Progress": "bg-secondary/15 text-secondary",
  Done: "bg-primary/15 text-primary",
};

function StatusPill({ status }: { status: Status }) {
  return (
    <span className={`px-1.5 py-0.5 rounded-full font-label-code text-[9px] uppercase ${STATUS_CLASSES[status]}`}>
      {status}
    </span>
  );
}

function SectionTag({ children, tone = "secondary" }: { children: React.ReactNode; tone?: "secondary" | "error" | "primary" }) {
  const toneClasses =
    tone === "error"
      ? "bg-error/15 text-error"
      : tone === "primary"
        ? "text-primary"
        : "bg-secondary/15 text-secondary";
  return (
    <span className={`px-1.5 py-0.5 rounded-full font-label-code text-[9px] uppercase tracking-wider ${toneClasses}`}>
      {children}
    </span>
  );
}

function StatBox({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-lg border border-surface-container-high p-space-sm">
      <p className="font-label-code text-[9px] text-on-surface-variant uppercase">{label}</p>
      <p className={`font-label-numeric text-[13px] mt-0.5 ${highlight ? "text-primary" : "text-on-surface"}`}>{value}</p>
    </div>
  );
}

function Card({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

const PIPELINE_ROWS: Array<{ workstream: string; change: string; status: Status }> = [
  {
    workstream: "Licensed Data Feed",
    change: "NSE-approved vendor (e.g. Global Datafeeds, Truedata) replaces scraped/static data",
    status: "Not Started",
  },
  {
    workstream: "Public Backtest",
    change: "Published, out-of-sample hit-rate per signal type",
    status: "Not Started",
  },
  {
    workstream: "Latency Transparency",
    change: "Status/incident pages already prototyped — extend to real feed SLAs",
    status: "Prototyped",
  },
];

const NEXT_STEPS = [
  "Lock down the regulatory classification — one conversation with securities counsel.",
  "Wire one real, licensed data feed into the screener only — smallest surface area, biggest trust payoff.",
  "Launch the screener free, no login required, and start collecting real usage data.",
  "Layer in alerts as the first paid tier.",
  "Only introduce signals / confidence scores once backtests are public and compliance is cleared.",
];

const CHECKLIST_STORAGE_KEY = "np-execution-roadmap-checklist-v1";

/** Persists which of the Next Steps are checked off, per-browser, across reloads. */
function useChecklist(total: number) {
  const [checked, setChecked] = useState<boolean[]>(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!raw) return Array(total).fill(false);
      const parsed = JSON.parse(raw) as boolean[];
      if (!Array.isArray(parsed) || parsed.length !== total) return Array(total).fill(false);
      return parsed;
    } catch {
      return Array(total).fill(false);
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // localStorage can throw (private browsing, quota) — progress just won't persist.
    }
  }, [checked]);

  function toggle(index: number) {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  }

  const completed = checked.filter(Boolean).length;
  return { checked, toggle, completed };
}

function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const done = completed === total;
  return (
    <div className="flex items-center gap-space-sm w-full sm:w-64">
      <div className="flex-1 h-2 rounded-full bg-surface-container-high overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        className={`shrink-0 font-label-code text-[10px] uppercase tracking-wider ${
          done ? "text-primary" : "text-on-surface-variant"
        }`}
      >
        {completed}/{total} done
      </span>
    </div>
  );
}

/**
 * The "Immediate Next Steps" list, made interactive: each step is a
 * checkbox whose state persists to localStorage, with a progress bar
 * that fills in as steps get checked off. A static HTML page can't do
 * this without a backend — it's the kind of thing React state is for.
 */
function NextStepsCard() {
  const { checked, toggle, completed } = useChecklist(NEXT_STEPS.length);

  return (
    <Card delay={0.15}>
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">05 · Immediate Next Steps</h2>
        <div className="flex items-center gap-space-sm">
          <SectionTag tone="primary">Ordered By Dependency</SectionTag>
        </div>
      </div>
      <ProgressBar completed={completed} total={NEXT_STEPS.length} />
      <ol className="flex flex-col gap-space-sm">
        {NEXT_STEPS.map((step, i) => {
          const isChecked = checked[i];
          return (
            <li key={step}>
              <button
                type="button"
                onClick={() => toggle(i)}
                className="w-full flex items-start gap-space-sm text-left group"
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-full font-label-code text-[11px] flex items-center justify-center mt-0.5 transition-colors ${
                    isChecked
                      ? "bg-primary text-on-primary"
                      : "bg-primary/15 text-primary group-hover:bg-primary/25"
                  }`}
                >
                  {isChecked ? <span className="material-symbols-outlined text-[14px]">check</span> : i + 1}
                </span>
                <p
                  className={`font-body-sm text-body-sm transition-colors ${
                    isChecked ? "text-on-surface-variant/50 line-through" : "text-on-surface-variant"
                  }`}
                >
                  {step}
                </p>
              </button>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

export default function ExecutionRoadmap() {
  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Execution Roadmap</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            How Nifty Pulse moves from prototype to a real, compliant, revenue-generating product — sequenced by
            risk and dependency, not feature wishlist.
          </p>
        </div>
        <span className="shrink-0 px-3.5 py-2 rounded-full bg-surface-container-high border border-outline-variant font-label-code text-[11px] text-on-surface-variant uppercase tracking-wider">
          Internal Planning Doc
        </span>
      </div>

      <div className="np-card-enter rounded-xl border border-primary/30 bg-primary/5 p-space-md flex items-start gap-space-sm">
        <span className="material-symbols-outlined text-primary mt-0.5">info</span>
        <p className="font-body-sm text-[11px] text-on-surface-variant">
          This page tracks product/business execution planning, not the signal model itself.
        </p>
      </div>

      <Card delay={0.035}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">00 · What's Real vs. Simulated</h2>
          <SectionTag tone="primary">Read This First</SectionTag>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Stated plainly, not left for a reviewer to discover: this app is a UI prototype built to test a
          feature idea end-to-end. The table below is the honest accounting of what that means.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body-sm text-[12px]">
            <thead>
              <tr className="text-on-surface-variant border-b border-surface-container-high">
                <th className="py-1.5 pr-3 font-medium">Piece</th>
                <th className="py-1.5 pr-3 font-medium">Status</th>
                <th className="py-1.5 font-medium">What that means</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-surface-container-high/60">
                <td className="py-2 pr-3 text-on-surface font-medium">
                  Query-box filter patch on{" "}
                  <a
                    href="https://github.com/penzulo/vriddhi"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    penzulo/vriddhi
                  </a>
                </td>
                <td className="py-2 pr-3">
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    Real &amp; Verified
                  </span>
                </td>
                <td className="py-2 text-on-surface-variant">
                  Built against the real codebase's real `CmEodRow` fields, type-checked and built clean
                  against it. Filters only the already-fetched page of rows, not the full server-side
                  history — that scope cut is deliberate, not hidden.
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/60">
                <td className="py-2 pr-3 text-on-surface font-medium">Screener query parser (this app)</td>
                <td className="py-2 pr-3">
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    Real Code, Sample Data
                  </span>
                </td>
                <td className="py-2 text-on-surface-variant">
                  The parser, condition evaluation, and audit trail are genuinely functional — run any
                  query and it really evaluates it. It's just evaluating fabricated rows, not a live feed.
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/60">
                <td className="py-2 pr-3 text-on-surface font-medium">
                  Dashboard &amp; Watchlist prices / day-change %
                </td>
                <td className="py-2 pr-3">
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    Real, Dated Snapshot
                  </span>
                </td>
                <td className="py-2 text-on-surface-variant">
                  Real NSE last-traded prices and change%, captured live via Google Finance on 3 Dec 2026,
                  ~3:30 PM IST. A snapshot, not a live feed — it won't move after that timestamp. Confidence
                  score, RSI, VWAP, pivots, delivery%, and PCR on those same cards are still simulated (next
                  row) — this prototype has no tick/order-book feed to compute those for real.
                </td>
              </tr>
              <tr className="border-b border-surface-container-high/60">
                <td className="py-2 pr-3 text-on-surface font-medium">
                  Stock Detail, Settings, Profile, Subscription, etc. — and the signal-engine fields
                  (confidence, RSI, VWAP, pivots, delivery%, PCR) on the Dashboard/Watchlist cards above
                </td>
                <td className="py-2 pr-3">
                  <span className="px-1.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-label-code text-[9px] uppercase">
                    UI Prototype
                  </span>
                </td>
                <td className="py-2 text-on-surface-variant">
                  Real interactive React (toggles, forms, tabs, accordions all have working state) over
                  fabricated confidence scores and incident history. No backend, no auth, nothing
                  persisted.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-on-surface font-medium">Live ticker / "Updated Ns ago"</td>
                <td className="py-2 pr-3">
                  <span className="px-1.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-label-code text-[9px] uppercase">
                    Simulated
                  </span>
                </td>
                <td className="py-2 text-on-surface-variant">
                  A `setInterval` resetting a counter — there is no data feed underneath it.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card delay={0.03}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">01 · Regulatory Foundation</h2>
          <SectionTag tone="error">Blocking</SectionTag>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Any tool producing buy/sell signals or confidence scores on Indian equities can fall under SEBI's
          Research Analyst or Investment Adviser regulations. This gets resolved before distribution scales, not
          after — retrofitting compliance after user growth is materially more expensive than building it in from
          day one.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
          <StatBox label="Classification" value="Analytics vs. Advice" />
          <StatBox label="Disclosure Surface" value="Methodology + Backtests" />
          <StatBox label="Review" value="Securities Counsel" highlight />
        </div>
      </Card>

      <Card delay={0.06}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">02 · Real Signal Pipeline</h2>
          <SectionTag>Dependency</SectionTag>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Replace the static demo dataset with a licensed feed and a documented, out-of-sample backtest. Confidence
          scores mean nothing to a sophisticated user without a visible historical hit-rate and honest latency
          reporting.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th className="pb-2 pr-3">Workstream</th>
                <th className="pb-2 pr-3">What Changes</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
              {PIPELINE_ROWS.map((row) => (
                <tr key={row.workstream} className="hover:bg-surface-container transition-colors">
                  <td className="py-2 pr-3 text-on-surface">{row.workstream}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{row.change}</td>
                  <td className="py-2">
                    <StatusPill status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card delay={0.09}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">03 · Monetization — One Wedge, Not Five</h2>
          <SectionTag>Strategy</SectionTag>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          The prototype currently surfaces screener, watchlist, alerts, and subscription pages — which reads as
          "monetize everything." Execution means picking the lowest-regulatory-risk wedge first and proving it
          before expanding.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-space-sm">
            <p className="font-label-code text-[9px] text-primary uppercase">Recommended First</p>
            <p className="font-body-sm text-[12px] text-on-surface mt-1">
              Screener-as-tool — pay for filters, like Screener.in / Chartink. Low regulatory surface.
            </p>
          </div>
          <div className="rounded-lg border border-surface-container-high p-space-sm">
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase">Second</p>
            <p className="font-body-sm text-[12px] text-on-surface mt-1">
              Alerts-as-a-service — pay for delivery infrastructure, not the underlying "advice."
            </p>
          </div>
        </div>
        <p className="font-body-sm text-[11px] text-on-surface-variant">
          Avoid leading with "confidence score + buy signal" as the paid hook until Section 01 is cleared — it's
          the highest-risk, highest-regulation surface in the product.
        </p>
      </Card>

      <Card delay={0.12}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">04 · Go-To-Market</h2>
          <SectionTag>Distribution</SectionTag>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Launch the screener and watchlist free, with no login, to build trust and gather usage data before
          gating anything. Early-adopter distribution for this category lives inside active trading communities —
          not generic professional networks.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-sm">
          <StatBox label="Phase 1" value="Free Screener" />
          <StatBox label="Phase 2" value="Trading Communities" />
          <StatBox label="Phase 3" value="Paid Alerts Tier" />
          <StatBox label="Phase 4" value="Signals (Post-Compliance)" highlight />
        </div>
      </Card>

      <NextStepsCard />
    </div>
  );
}
