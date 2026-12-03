import { useState } from "react";
import { useToast } from "../components/Toast";
import { DASHBOARD_CARDS, SECTORS, SENTIMENT_STYLES, type DashboardCard } from "../data/dashboard";

const FILTERS = [
  "All Nifty 500",
  "High Confidence (>80%)",
  "Multi-Timeframe Confluence",
  "Breakout Watch",
  "Momentum Leaders",
];

function BreadthPanel() {
  const { showToast } = useToast();
  return (
    <section className="w-full bg-surface-container-low rounded-xl p-space-lg shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-lg">
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs">
              <span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">
                BENCHMARK REF
              </span>
              <span className="px-1.5 py-0.5 rounded-sm bg-surface-container-high font-label-code text-label-code uppercase text-primary">
                NSE CASH
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-space-sm mt-0.5">
              <span className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                NIFTY 50
              </span>
              <span className="font-headline-md text-headline-md text-on-surface font-semibold tabular-nums">
                24,852.40
              </span>
              <div className="flex items-center text-primary font-label-numeric text-label-numeric gap-0.5">
                <span className="material-symbols-outlined text-sm">north_east</span>
                <span>+0.64%</span>
              </div>
            </div>
          </div>
          <div className="h-10 w-px bg-surface-container-highest hidden sm:block" />
          <div className="flex flex-col justify-center">
            <span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">
              Market Breadth (500)
            </span>
            <div className="flex items-center gap-space-md mt-1 font-label-numeric text-label-numeric">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-on-surface font-semibold">312</span>
                <span className="text-on-surface-variant text-body-sm">Adv</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-on-surface font-semibold">174</span>
                <span className="text-on-surface-variant text-body-sm">Dec</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-surface-bright" />
                <span className="text-on-surface font-semibold">14</span>
                <span className="text-on-surface-variant text-body-sm">Unch</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-space-md">
          <div className="flex items-center gap-space-sm bg-surface-container px-space-md py-1.5 rounded-lg shadow-sm">
            <span className="material-symbols-outlined text-primary text-base">hub</span>
            <div className="flex flex-col">
              <span className="font-label-code text-label-code uppercase text-on-surface-variant">
                Strong Confluence
              </span>
              <span className="font-label-numeric text-label-numeric font-semibold text-primary">
                142 Stocks (15m + 1D)
              </span>
            </div>
          </div>
          <div className="flex items-center gap-space-sm bg-surface-container px-space-md py-1.5 rounded-lg shadow-sm">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <div className="flex flex-col">
              <span className="font-label-code text-label-code uppercase text-on-surface-variant">
                Regime Engine
              </span>
              <span className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                Selective Risk-On · India VIX 11.8
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => showToast("Advanced matrix filter builder is coming soon")}
            className="h-9 px-3 bg-surface-container hover:bg-surface-container-high transition-colors rounded-lg flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-label-code text-label-code uppercase tracking-wider"
          >
            <span className="material-symbols-outlined text-sm">tune</span>
            <span>Matrix Filter</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-space-md mt-space-lg pt-space-md bg-surface-container-low">
        <div className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:pb-0">
          <FilterRail />
        </div>
        <div className="hidden md:flex items-center gap-space-xs text-on-surface-variant font-label-code text-label-code uppercase">
          <span>SORT:</span>
          <span className="text-on-surface font-medium">CONFLUENCE VECTOR</span>
        </div>
      </div>
    </section>
  );
}

function FilterRail() {
  const [active, setActive] = useState(FILTERS[0]);
  return (
    <>
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => setActive(f)}
          className={
            "px-3 py-1.5 rounded-md font-label-code text-label-code uppercase tracking-wider transition-all whitespace-nowrap " +
            (active === f
              ? "bg-primary text-on-primary font-semibold"
              : "bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high")
          }
        >
          {f}
        </button>
      ))}
    </>
  );
}

function EkgStrip() {
  const segment = (
    <svg className="h-6 w-1/2 shrink-0 overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 24">
      <defs>
        <linearGradient id="ekgGlow" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#2bb67f" stopOpacity={0.3} />
          <stop offset="50%" stopColor="#5ddba0" stopOpacity={1} />
          <stop offset="100%" stopColor="#2bb67f" stopOpacity={0.3} />
        </linearGradient>
        <filter height="160%" id="ekgFilter" width="120%" x="-10%" y="-30%">
          <feGaussianBlur result="blur" stdDeviation={1.5} />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M 0,12 L 60,12 L 80,12 L 95,5 L 105,21 L 115,2 L 125,18 L 135,12 L 180,12 L 200,12 L 220,13 L 235,4 L 245,23 L 258,0 L 270,22 L 282,12 L 340,12 L 390,12 L 415,8 L 425,16 L 435,12 L 480,12 L 500,12 L 515,6 L 525,20 L 538,1 L 550,23 L 562,12 L 620,12 L 660,12 L 685,7 L 695,20 L 705,3 L 715,19 L 725,12 L 800,12"
        fill="none"
        filter="url(#ekgFilter)"
        stroke="url(#ekgGlow)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
      />
    </svg>
  );
  return (
    <div
      aria-hidden="true"
      className="w-full h-8 bg-surface-container-low/70 border border-surface-container rounded-lg overflow-hidden relative flex items-center shadow-inner"
    >
      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-lowest/80 backdrop-blur border border-primary/30">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
        <span className="font-label-code text-[10px] uppercase tracking-wider text-primary font-bold">
          TICK STREAM EKG
        </span>
      </div>
      <div className="animate-ekg h-full flex items-center opacity-90">
        {segment}
        {segment}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-container-low to-transparent" />
    </div>
  );
}

function SectorHeatmap() {
  return (
    <section className="w-full bg-surface-container-low rounded-xl p-space-md shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-space-xs pb-space-sm mb-space-sm">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-primary text-base">view_carousel</span>
          <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface tracking-normal">
            Sector Inflow & Momentum Vector
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-space-sm font-label-code text-label-code text-on-surface-variant">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-secondary" /> Bearish Divergence (-2.5%)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-surface-variant" /> Neutral
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-primary" /> Bullish Inflow (+3.2%)
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-space-sm">
        {SECTORS.map((s, i) => (
          <div
            key={s.name}
            className="sector-tile-enter bg-surface-container p-2.5 rounded-lg hover:bg-surface-container-high transition-all cursor-pointer group shadow-sm"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="font-label-code text-label-code uppercase font-semibold text-on-surface">
                {s.name}
              </span>
              <span className={`font-label-numeric text-label-numeric font-bold ${s.changeClass}`}>
                {s.changePct}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-label-code text-label-code text-on-surface-variant">{s.directionLabel}</span>
              <span
                className={`px-1 py-0.5 rounded-sm font-label-code text-[10px] tracking-wider uppercase ${s.tierClass}`}
              >
                {s.tierLabel}
              </span>
            </div>
            <div className="w-full bg-surface-container-highest h-1 rounded-full mt-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${s.barClass}`}
                style={{ width: `${s.barWidth}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StockCard({ card, delay }: { card: DashboardCard; delay: number }) {
  const style = SENTIMENT_STYLES[card.sentiment];
  const dashoffset = 88 - (88 * card.confidence) / 100;
  const gradId = `grad-${card.ticker}`;
  const fillPath = `${card.sparkPath} L 300,48 L 0,48 Z`;
  const lastPoint = card.sparkPath.trim().split(/\s+/).slice(-1)[0];
  const [, endYRaw] = lastPoint.split(",");
  const endY = Number(endYRaw ?? 24);

  return (
    <article
      className={`stock-card-enter stock-interactive-card ${style.hoverClass} bg-surface-container-low border border-transparent ${style.borderHoverClass} rounded-xl p-space-lg shadow-sm flex flex-col justify-between`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-space-xs">
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">
                {card.ticker}
              </h3>
              <span
                className={`px-2 py-0.5 rounded font-label-code text-label-code uppercase font-semibold ${style.tag}`}
              >
                {card.sentiment}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px]">
              {card.company}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                <circle
                  className="text-surface-container-highest"
                  cx={18}
                  cy={18}
                  fill="none"
                  r={14}
                  stroke="currentColor"
                  strokeWidth={3}
                />
                <circle
                  className={`confidence-ring-sweep ${style.ring}`}
                  cx={18}
                  cy={18}
                  fill="none"
                  r={14}
                  stroke="currentColor"
                  strokeDasharray={88}
                  strokeLinecap="round"
                  strokeWidth={3}
                  style={{ ["--target-dashoffset" as string]: `${dashoffset}px` }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-on-surface">
                {card.confidence}%
              </span>
            </div>
            <span className="font-label-code text-[10px] uppercase text-on-surface-variant mt-0.5">AI Conf.</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between mt-space-md">
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-lg text-headline-lg font-bold text-on-surface tabular-nums">
              {card.price}
            </span>
            <span className={`font-label-numeric text-label-numeric font-semibold tabular-nums ${style.ring}`}>
              {card.change}
            </span>
          </div>
          <span className="font-label-code text-label-code text-on-surface-variant uppercase">NSE · EQ</span>
        </div>

        <div className="w-full h-12 my-space-md overflow-hidden">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 48">
            <defs>
              <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={style.spark} stopOpacity={0.25} />
                <stop offset="100%" stopColor={style.spark} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path d={fillPath} fill={`url(#${gradId})`} />
            <path
              className="sparkline-path"
              d={card.sparkPath}
              fill="none"
              stroke={style.spark}
              strokeLinecap="round"
              strokeWidth={2}
            />
            <circle className="sparkline-pulse-dot animate-pulse" cx={300} cy={endY} fill={style.spark} r={3} />
          </svg>
        </div>

        <div className="bg-surface-container rounded-lg p-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">
              Timeframe Confluence
            </span>
            <span className={`font-label-code text-label-code uppercase font-bold ${style.ring}`}>
              {card.confluenceLabel}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {card.tfDots.map((dot) => (
              <div
                key={dot.label}
                className="flex flex-col items-center gap-1 bg-surface-container-high py-1 rounded"
              >
                <span className="font-label-code text-[10px] text-on-surface-variant">{dot.label}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${dot.cls}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-space-md pt-space-sm bg-surface-container-low flex items-center justify-between text-on-surface-variant font-label-code text-label-code">
        {card.metrics.map((m) => (
          <span key={m.label}>
            {m.label} <strong className="text-on-surface font-semibold">{m.value}</strong>
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Dashboard() {
  return (
    <div className="flex flex-col w-full gap-space-lg pt-space-md">
      <BreadthPanel />
      <EkgStrip />
      <SectorHeatmap />
      <main className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg">
        {DASHBOARD_CARDS.map((card, i) => (
          <StockCard key={card.ticker} card={card} delay={i * 40} />
        ))}
      </main>
    </div>
  );
}
