import { useState } from "react";
import { Link } from "react-router-dom";

type TimeframeId = "5m" | "15m" | "1h" | "1d";

interface TimeframeTab {
  id: TimeframeId;
  label: string;
  badge: string;
}

const TF_TABS: TimeframeTab[] = [
  { id: "5m", label: "5 MIN", badge: "78%" },
  { id: "15m", label: "15 MIN", badge: "STRONG 94%" },
  { id: "1h", label: "1 HOUR", badge: "88%" },
  { id: "1d", label: "1 DAY", badge: "91%" },
];

export default function StockDetail() {
  const [activeTf, setActiveTf] = useState<TimeframeId>("15m");

  return (
<div className="flex flex-col w-full">

<div className="w-full max-w-[1720px] mx-auto px-gutter-desktop py-space-md flex flex-col gap-space-lg">

<header className="flex flex-col gap-space-md">

<div className="flex flex-wrap items-center justify-between gap-space-sm text-body-sm text-on-surface-variant/80">
<div className="flex items-center gap-space-xs">
<Link className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-low hover:bg-surface-container hover:text-on-surface text-primary transition-all" to="/dashboard">
<span className="material-symbols-outlined text-sm">arrow_back</span>
<span className="hidden sm:inline font-label-numeric text-label-numeric tracking-wide font-medium">Back to Signals</span>
</Link>
<span className="hidden sm:inline text-outline-variant font-light mx-1">/</span>
<span className="hidden sm:inline hover:text-on-surface transition-colors cursor-pointer">Dashboard</span>
<span className="hidden sm:inline text-outline-variant font-light mx-1">/</span>
<span className="hidden sm:inline hover:text-on-surface transition-colors cursor-pointer">Nifty 500</span>
<span className="text-outline-variant font-light mx-1">/</span>
<span className="text-primary font-medium">RELIANCE</span>
</div>
<div className="flex items-center gap-space-sm">
<div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
<span className="font-label-code text-label-code uppercase tracking-wider text-primary font-semibold">● LIVE · UPDATED 2s AGO</span>
</div>
<div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high/60 text-on-surface-variant font-label-code text-label-code uppercase">
<span>NSE EQ</span>
<span className="text-outline-variant">·</span>
<span>SEG: CASH</span>
</div>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-space-lg relative overflow-hidden">
<div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

<div className="flex flex-col lg:flex-row lg:items-center gap-space-xl">
<div className="flex flex-col gap-1.5">
<div className="flex flex-wrap items-center gap-space-xs">
<h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold">RELIANCE</h1>
<span className="px-2 py-0.5 rounded bg-surface-container-highest font-label-code text-label-code uppercase text-on-surface-variant">LARGE CAP · NIFTY 50</span>
<span className="px-2 py-0.5 rounded bg-surface-container font-label-code text-label-code uppercase text-primary font-semibold">BETA 0.88</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant/90">Reliance Industries Ltd · Energy &amp; Retail Conglomerate</p>
</div>

<div className="flex flex-wrap items-baseline gap-space-md border-l-0 lg:border-l lg:border-surface-container-high lg:pl-space-xl">
<div className="flex items-baseline gap-2">
<span className="font-headline-xl text-headline-xl text-on-surface font-extrabold tracking-tight tabular-nums">₹2,948.50</span>
<span className="inline-block w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(93, 219, 160, 0.7)]" title="Tick Ingest Active"></span>
</div>
<div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary-container/20 text-primary font-label-numeric text-label-numeric font-bold">
<span className="material-symbols-outlined text-base">arrow_drop_up</span>
<span>+₹55.70 (+1.92%)</span>
</div>
</div>
</div>

<div className="flex flex-wrap items-center gap-space-xs z-10">
<button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface transition-all shadow-sm">
<span className="material-symbols-outlined text-lg text-primary">notifications_active</span>
<span className="font-headline-sm text-headline-sm font-medium">Set Signal Alert</span>
</button>
<button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface transition-all shadow-sm">
<span className="material-symbols-outlined text-lg text-secondary">bookmark_add</span>
<span className="font-headline-sm text-headline-sm font-medium">Watchlist</span>
</button>
<button className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface transition-all">
<span className="material-symbols-outlined text-lg">share</span>
</button>
</div>
</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-0.5">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Day Range (H / L)</span>
<div className="flex items-baseline justify-between font-label-numeric text-label-numeric font-semibold text-on-surface">
<span className="text-secondary">L: ₹2,912.10</span>
<span className="text-primary">H: ₹2,962.00</span>
</div>
<div className="w-full bg-surface-container-high h-1 rounded-full overflow-hidden mt-1.5">
<div className="bg-gradient-to-r from-secondary via-primary-container to-primary h-full w-[72%] rounded-full"></div>
</div>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-0.5">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Volume-Weighted (VWAP)</span>
<span className="font-label-numeric text-label-numeric font-semibold text-on-surface">₹2,936.40 <span className="text-primary font-normal text-xs">(+₹12.10 premium)</span></span>
<span className="font-body-sm text-body-sm text-on-surface-variant/80">Support cushion firm</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-0.5">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">52-Week Boundary</span>
<div className="flex items-baseline justify-between font-label-numeric text-label-numeric font-semibold text-on-surface">
<span className="text-on-surface-variant">₹2,220.30</span>
<span className="text-on-surface">ATH: ₹3,024.90</span>
</div>
<span className="font-body-sm text-body-sm text-primary">2.5% below historical peak</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-0.5">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Institutional Tape Velocity</span>
<span className="font-label-numeric text-label-numeric font-semibold text-primary">Aggressive Accumulation</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Block turnover 2.4x median</span>
</div>
</div>
</header>

<div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md p-space-sm rounded-lg bg-surface-container-low">

<div className="relative flex items-center min-w-0 w-full lg:w-auto">
<nav aria-label="Timeframe Selection" className="relative z-10 flex items-center gap-1.5 overflow-x-auto">
{TF_TABS.map((tab) => (
<button
key={tab.id}
type="button"
onClick={() => setActiveTf(tab.id)}
className={
activeTf === tab.id
? "relative flex items-center gap-2 px-3.5 py-2 rounded bg-surface-container text-primary font-label-code text-label-code font-bold cursor-pointer select-none"
: "relative flex items-center gap-2 px-3.5 py-2 rounded font-label-code text-label-code text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer select-none"
}
>
{activeTf === tab.id && <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
<span>{tab.label}</span>
<span
className={
activeTf === tab.id
? "px-1.5 py-0.5 rounded bg-primary/20 text-primary font-semibold text-[10px]"
: "px-1.5 py-0.5 rounded bg-surface-container-high text-primary/80 font-semibold text-[10px]"
}
>
↑ {tab.badge}
</span>
</button>
))}
</nav>
</div>

<div className="flex flex-wrap items-center gap-space-xs">
<div className="flex items-center bg-surface-container rounded p-0.5">
<button className="px-2 py-1 rounded bg-surface-container-high text-primary" title="Candlesticks">
<span className="material-symbols-outlined text-base">candlestick_chart</span>
</button>
<button className="px-2 py-1 rounded text-on-surface-variant hover:text-on-surface" title="Line Chart">
<span className="material-symbols-outlined text-base">show_chart</span>
</button>
</div>
<div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container text-on-surface font-label-code text-label-code">
<span className="material-symbols-outlined text-primary text-sm">tune</span>
<span className="text-on-surface-variant">ACTIVE:</span>
<span className="text-primary">BB (20,2)</span>
<span className="text-on-surface-variant">·</span>
<span className="text-primary">EMA 20</span>
<span className="text-on-surface-variant">·</span>
<span className="text-secondary">RSI (14)</span>
</div>
<button className="p-2 rounded bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high" title="Draw tools">
<span className="material-symbols-outlined text-base">draw</span>
</button>
<button className="p-2 rounded bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high" title="Terminal Fullscreen">
<span className="material-symbols-outlined text-base">fullscreen</span>
</button>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">

<div className="lg:col-span-8 rounded-xl bg-surface-container-low p-space-lg shadow-sm flex flex-col gap-space-md relative transition-all duration-300" id="chart-workspace">
<div className="flex flex-wrap items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-md">
<div className="flex items-center gap-2">
<span className="font-headline-md text-headline-md text-on-surface" id="chart-title">RELIANCE · 15m Confluence</span>
<span className="px-2 py-0.5 rounded bg-surface-container font-label-code text-label-code text-primary uppercase" id="chart-badge">Bull Flag Expansion</span>
</div>
</div>

<div className="flex items-center gap-space-md font-label-code text-label-code">
<span className="flex items-center gap-1.5 text-on-surface-variant">
<span className="w-2.5 h-0.5 bg-primary inline-block"></span> EMA 20 (₹2,938.2)
            </span>
<span className="flex items-center gap-1.5 text-on-surface-variant">
<span className="w-2.5 h-0.5 bg-secondary inline-block"></span> SMA 50 (₹2,924.0)
            </span>
<span className="flex items-center gap-1.5 text-on-surface-variant">
<span className="w-2.5 h-0.5 bg-on-surface-variant/40 inline-block"></span> BB Bands
            </span>
</div>
</div>

<div className="relative w-full h-[460px] bg-surface-container-lowest rounded-lg overflow-hidden flex flex-col justify-between p-space-sm select-none">

<div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-space-md">
<div className="w-full border-b border-surface-container/50"></div>
<div className="w-full border-b border-surface-container/50"></div>
<div className="w-full border-b border-surface-container/50"></div>
<div className="w-full border-b border-surface-container/50"></div>
<div className="w-full border-b border-surface-container/50"></div>
</div>

<div className="absolute top-2 right-2 bottom-12 flex flex-col justify-between font-label-code text-label-code text-on-surface-variant/70 text-right pointer-events-none z-10">
<span>₹2,965.00</span>
<span>₹2,950.00</span>
<span className="text-primary font-bold">₹2,938.20 (EMA)</span>
<span>₹2,925.00</span>
<span>₹2,910.00</span>
</div>

<svg className="w-full h-[370px] z-0 overflow-visible chart-progressive-draw" id="candlestick-svg" preserveAspectRatio="none" viewBox="0 0 1000 370">
<defs>
<linearGradient id="bbBandFill" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stopColor="#aec6ff" stopOpacity="0.08"></stop>
<stop offset="100%" stopColor="#5ddba0" stopOpacity="0.03"></stop>
</linearGradient>
</defs>

<path d="M 40,240 C 180,225 320,210 460,180 C 600,150 740,130 960,85 L 960,260 C 740,310 600,320 460,335 C 320,345 180,350 40,355 Z" fill="url(#bbBandFill)"></path>

<path d="M 40,240 C 180,225 320,210 460,180 C 600,150 740,130 960,85" fill="none" opacity="0.45" stroke="#aec6ff" strokeDasharray="3,3" strokeWidth="1"></path>
<path d="M 40,355 C 180,350 320,345 460,335 C 600,320 740,310 960,260" fill="none" opacity="0.45" stroke="#aec6ff" strokeDasharray="3,3" strokeWidth="1"></path>

<path d="M 40,305 Q 260,290 500,270 T 960,220" fill="none" opacity="0.6" stroke="#aec6ff" strokeWidth="1.75"></path>

<path d="M 40,285 Q 260,260 520,210 T 960,120" fill="none" stroke="#5ddba0" strokeWidth="2.25"></path>


<line stroke="#5ddba0" strokeWidth="1.5" x1="50" x2="50" y1="280" y2="330"></line>
<rect fill="#5ddba0" height="30" rx="1" width="12" x="44" y="290"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="95" x2="95" y1="285" y2="320"></line>
<rect fill="#aec6ff" height="18" rx="1" width="12" x="89" y="292"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="140" x2="140" y1="270" y2="310"></line>
<rect fill="#5ddba0" height="24" rx="1" width="12" x="134" y="278"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="185" x2="185" y1="250" y2="295"></line>
<rect fill="#5ddba0" height="26" rx="1" width="12" x="179" y="260"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="230" x2="230" y1="255" y2="285"></line>
<rect fill="#aec6ff" height="15" rx="1" width="12" x="224" y="262"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="275" x2="275" y1="250" y2="280"></line>
<rect fill="#5ddba0" height="14" rx="1" width="12" x="269" y="258"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="320" x2="320" y1="252" y2="290"></line>
<rect fill="#aec6ff" height="18" rx="1" width="12" x="314" y="265"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="365" x2="365" y1="248" y2="295"></line>
<rect fill="#5ddba0" height="12" rx="1" width="12" x="359" y="252"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="410" x2="410" y1="220" y2="270"></line>
<rect fill="#5ddba0" height="30" rx="1" width="12" x="404" y="230"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="455" x2="455" y1="195" y2="245"></line>
<rect fill="#5ddba0" height="32" rx="1" width="12" x="449" y="205"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="500" x2="500" y1="198" y2="235"></line>
<rect fill="#aec6ff" height="16" rx="1" width="12" x="494" y="205"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="545" x2="545" y1="200" y2="232"></line>
<rect fill="#aec6ff" height="14" rx="1" width="12" x="539" y="208"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="590" x2="590" y1="205" y2="230"></line>
<rect fill="#5ddba0" height="10" rx="1" width="12" x="584" y="210"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="635" x2="635" y1="175" y2="225"></line>
<rect fill="#5ddba0" height="32" rx="1" width="12" x="629" y="185"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="680" x2="680" y1="150" y2="200"></line>
<rect fill="#5ddba0" height="32" rx="1" width="12" x="674" y="160"></rect>

<line stroke="#aec6ff" strokeWidth="1.5" x1="725" x2="725" y1="140" y2="185"></line>
<rect fill="#aec6ff" height="18" rx="1" width="12" x="719" y="152"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="770" x2="770" y1="125" y2="175"></line>
<rect fill="#5ddba0" height="28" rx="1" width="12" x="764" y="138"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="815" x2="815" y1="100" y2="155"></line>
<rect fill="#5ddba0" height="34" rx="1" width="12" x="809" y="112"></rect>

<line stroke="#5ddba0" strokeWidth="1.5" x1="860" x2="860" y1="75" y2="135"></line>
<rect fill="#5ddba0" height="32" rx="1" width="12" x="854" y="90"></rect>

<line stroke="#5ddba0" strokeWidth="2" x1="905" x2="905" y1="88" y2="148"></line>
<rect className="animate-pulse" fill="#5ddba0" height="28" rx="1.5" width="14" x="898" y="105"></rect>

<circle cx="905" cy="105" fill="#5ddba0" r="4.5"></circle>
<circle className="animate-ping" cx="905" cy="105" fill="#5ddba0" opacity="0.3" r="10"></circle>
</svg>

<div className="w-full h-14 flex items-end gap-1 px-4 pt-2 border-t border-surface-container/30 bg-surface-container-lowest/50 chart-progressive-draw" id="volume-pane">
<div className="flex-1 bg-primary/20 h-4 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/20 h-3 rounded-t-xs"></div>
<div className="flex-1 bg-primary/20 h-6 rounded-t-xs"></div>
<div className="flex-1 bg-primary/30 h-7 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/20 h-4 rounded-t-xs"></div>
<div className="flex-1 bg-primary/20 h-3 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/20 h-5 rounded-t-xs"></div>
<div className="flex-1 bg-primary/20 h-4 rounded-t-xs"></div>
<div className="flex-1 bg-primary/40 h-8 rounded-t-xs"></div>
<div className="flex-1 bg-primary/50 h-10 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/20 h-3 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/20 h-2 rounded-t-xs"></div>
<div className="flex-1 bg-primary/30 h-4 rounded-t-xs"></div>
<div className="flex-1 bg-primary/70 h-12 rounded-t-xs"></div>
<div className="flex-1 bg-primary/60 h-11 rounded-t-xs"></div>
<div className="flex-1 bg-secondary/30 h-5 rounded-t-xs"></div>
<div className="flex-1 bg-primary/60 h-9 rounded-t-xs"></div>
<div className="flex-1 bg-primary/90 h-14 rounded-t-xs bg-primary"></div>
<div className="flex-1 bg-primary/80 h-12 rounded-t-xs"></div>
<div className="flex-1 bg-primary h-11 rounded-t-xs shadow-[0_0_8px_rgba(93, 219, 160, 0.5)]"></div>
</div>

<div className="w-full flex items-center justify-between font-label-code text-label-code text-on-surface-variant/60 px-2 pt-2 border-t border-surface-container/20">
<span>09:15</span>
<span>10:30</span>
<span>11:45</span>
<span>13:00</span>
<span>14:15</span>
<span className="text-primary font-bold">15:15 (NOW)</span>
<span>15:30</span>
</div>
</div>
</div>

<div className="lg:col-span-4 flex flex-col gap-space-md">

<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">QUANT ENGINE CONFLUENCE</span>
<span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-label-code text-label-code font-bold" id="quant-grade">GRADE AAA</span>
</div>

<div className="flex items-center gap-space-lg">
<div className="relative w-28 h-28 shrink-0 flex items-center justify-center rounded-full" id="gauge-container">
<svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">

<circle className="text-surface-container-highest" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="7"></circle>

<circle className="text-primary transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" cx="50" cy="50" fill="transparent" id="main-gauge-ring" r="42" stroke="currentColor" strokeDasharray="263.89" strokeDashoffset="15.83" strokeLinecap="round" strokeWidth="7"></circle>
</svg>
<div className="absolute flex flex-col items-center justify-center">
<span className="text-[26px] leading-none font-extrabold text-on-surface tabular-nums"><span id="main-gauge-number">94</span><span className="text-[13px] font-semibold text-primary">%</span></span>
<span className="text-[8px] font-bold uppercase tracking-wide text-on-surface-variant mt-1">CONFIDENCE</span>
</div>
</div>
<div className="flex flex-col gap-1">
<h2 className="font-headline-md text-headline-md text-on-surface leading-tight" id="quant-setup-title">AI Predictive Setup</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant" id="quant-setup-desc">68% historical win-rate for this pattern over 180 verified sessions.</p>
<div className="mt-1 flex items-center gap-1.5 text-primary font-label-numeric text-label-numeric font-medium">
<span className="material-symbols-outlined text-sm">auto_graph</span>
<span id="quant-edge">Expected Edge: +1.8% to +2.4%</span>
</div>
</div>
</div>
<div className="p-space-md rounded-lg bg-surface-container flex flex-col gap-1.5">
<div className="flex items-center justify-between text-body-sm">
<span className="text-on-surface-variant">Signal Vector:</span>
<span className="font-semibold text-primary" id="quant-vector">Bull Flag + Volume Inflow</span>
</div>
<div className="flex items-center justify-between text-body-sm">
<span className="text-on-surface-variant">Recommended Risk Point:</span>
<span className="font-label-numeric text-label-numeric text-on-surface" id="quant-risk">₹2,928.00 (Below 20 EMA)</span>
</div>
<div className="flex items-center justify-between text-body-sm">
<span className="text-on-surface-variant">Algorithmic Target:</span>
<span className="font-label-numeric text-label-numeric text-primary font-bold" id="quant-target">₹2,985.00 (+1.23%)</span>
</div>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant">ORDER BOOK DELTA &amp; PRESSURE</span>
<span className="material-symbols-outlined text-base text-primary">ssid_chart</span>
</div>

<div className="flex flex-col gap-1.5">
<div className="flex justify-between font-label-code text-label-code">
<span className="text-primary font-bold">Bids: 64.2%</span>
<span className="text-secondary font-bold">Asks: 35.8%</span>
</div>
<div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden flex">
<div className="bg-primary h-full w-[64.2%]"></div>
<div className="bg-secondary h-full w-[35.8%]"></div>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant/80">Net institutional buy pressure: +482,900 shares on tick level.</span>
</div>
<div className="grid grid-cols-2 gap-space-sm pt-space-xs">
<div className="p-space-sm rounded bg-surface-container flex flex-col">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Implied Vol (IV)</span>
<span className="font-label-numeric text-label-numeric font-bold text-on-surface">14.8% <span className="text-secondary font-normal text-xs">(-0.6%)</span></span>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Put/Call Ratio (PCR)</span>
<span className="font-label-numeric text-label-numeric font-bold text-primary">1.34 (Bullish)</span>
</div>
</div>
</div>
</div>
</div>

<section className="rounded-xl bg-surface-container-low p-space-lg shadow-sm flex flex-col gap-space-lg relative overflow-hidden transition-all duration-300" id="why-signal-section">
<div className="flex flex-wrap items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-9 h-9 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-xl">psychology</span>
</div>
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Why this signal</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">AI-Synthesized Quantitative Thesis &amp; Catalyst Breakdown</p>
</div>
</div>
<div className="flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-code text-label-code">
<span className="material-symbols-outlined text-xs text-primary">verified</span>
<span>MULTI-DATA SOURCE SYNTHESIS</span>
</div>
</div>

<div className="fade-in-up-stagger p-space-lg rounded-xl bg-surface-container flex flex-col gap-space-md border-l-4 border-l-primary" id="thesis-banner" style={{animationDelay: "150ms"}}>
<p className="font-body-lg text-body-lg text-on-surface/90 leading-relaxed" id="thesis-body-text">
  Price is currently testing the <strong className="text-primary font-semibold">₹2,950 psychological resistance</strong> following a clean morning consolidation on the 15-minute chart. While the 5-minute RSI is slightly stretched into overbought territory (72.4), the higher-timeframe daily trend remains firmly bullish and institutional order flow shows aggressive absorption. A brief healthy pullback toward the 20 EMA (<span className="text-on-surface font-medium underline decoration-primary/40 decoration-2">₹2,938</span>) is plausible before continuation toward the projected <strong className="text-primary font-semibold">₹2,985 daily pivot</strong>.
</p>
<div className="flex items-center gap-space-xs text-body-sm text-on-surface-variant" id="thesis-analyst-take">
<span className="material-symbols-outlined text-base text-primary">lightbulb</span>
<span>Analyst Take: Intraday dip buyers are heavily defended by heavy call unwinding between ₹2,920 and ₹2,940 strikes.</span>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">

<div className="fade-in-up-stagger p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors hover-lift-card" style={{animationDelay: "300ms"}}>
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-secondary font-bold uppercase">Momentum Indicator</span>
<span className="font-label-code text-label-code text-on-surface-variant/60">2:45 PM</span>
</div>
<p className="font-body-md text-body-md text-on-surface font-medium" id="chip-1-val">RSI (14): 72.4</p>
<span className="font-body-sm text-body-sm text-on-surface-variant" id="chip-1-desc">Overbought cooling into strong micro-trend.</span>
</div>

<div className="fade-in-up-stagger p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors hover-lift-card" style={{animationDelay: "420ms"}}>
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-primary font-bold uppercase">Volume Turnover</span>
<span className="font-label-code text-label-code text-on-surface-variant/60">2:42 PM</span>
</div>
<p className="font-body-md text-body-md text-on-surface font-medium" id="chip-2-val">Delivery Vol: 2.8x 10-day avg</p>
<span className="font-body-sm text-body-sm text-on-surface-variant" id="chip-2-desc">Institutional cash market accumulation detected.</span>
</div>

<div className="fade-in-up-stagger p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors hover-lift-card" style={{animationDelay: "540ms"}}>
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-primary font-bold uppercase">Derivative OI</span>
<span className="font-label-code text-label-code text-on-surface-variant/60">2:44 PM</span>
</div>
<p className="font-body-md text-body-md text-on-surface font-medium" id="chip-3-val">Put Writing @ 2,900 PE</p>
<span className="font-body-sm text-body-sm text-on-surface-variant" id="chip-3-desc">+18.4L OI added, creating fortified floor.</span>
</div>

<div className="fade-in-up-stagger p-space-md rounded-lg bg-surface-container flex flex-col justify-between gap-space-sm hover:bg-surface-container-high transition-colors hover-lift-card" style={{animationDelay: "660ms"}}>
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-secondary font-bold uppercase">Index Breadth</span>
<span className="font-label-code text-label-code text-on-surface-variant/60">Sector Feed</span>
</div>
<p className="font-body-md text-body-md text-on-surface font-medium" id="chip-4-val">Nifty Energy (+2.85%)</p>
<span className="font-body-sm text-body-sm text-on-surface-variant" id="chip-4-desc">Top performing sector across the entire exchange.</span>
</div>
</div>
</section>

<section className="flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Timeframe Vector Alignment</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Synchronized momentum across fractional, intermediate, and secular cycles.</p>
</div>
<div className="hidden sm:flex items-center gap-2">
<span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
<span className="font-label-code text-label-code uppercase text-on-surface font-semibold">3/4 Strong Bullish Confluence</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">

<div className="mini-card hover-lift-card p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between gap-space-md border border-surface-container hover:border-outline-variant/60 transition-all cursor-pointer">
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-on-surface-variant uppercase tracking-wider">5 Min View</span>

<div className="flex items-center gap-1.5 px-2 py-1 rounded bg-surface-container-high">
<div className="relative w-4 h-4">
<svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
<circle className="text-surface-variant" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeWidth="3.5"></circle>
<circle className="mini-ring-circle text-primary transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" cx="18" cy="18" data-target="78" fill="none" r="14" stroke="currentColor" strokeDasharray="87.96" strokeDashoffset="19.35" strokeLinecap="round" strokeWidth="3.5"></circle>
</svg>
</div>
<span className="font-label-code text-label-code text-on-surface font-bold">78%</span>
</div>
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-base">cached</span>
<span className="font-headline-sm text-headline-sm font-semibold text-secondary">Mild Pullback Risk</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">RSI 72.4 · Retesting EMA 9</p>
</div>

<div className="h-12 w-full pt-2">
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
<path d="M0,15 Q20,5 40,20 T70,5 T100,18" fill="none" stroke="#aec6ff" strokeWidth="2"></path>
<circle cx="100" cy="18" fill="#aec6ff" r="2.5"></circle>
</svg>
</div>
</div>

<div className="mini-card hover-lift-card p-space-lg rounded-xl bg-surface-container shadow-md flex flex-col justify-between gap-space-md relative overflow-hidden ring-1 ring-primary/40 border border-primary/30 transition-all cursor-pointer">
<div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-primary uppercase font-bold tracking-wider">15 Min View [ACTIVE]</span>

<div className="flex items-center gap-1.5 px-2 py-1 rounded bg-primary-container/20">
<div className="relative w-4 h-4">
<svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
<circle className="text-surface-variant" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeWidth="3.5"></circle>
<circle className="mini-ring-circle text-primary transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" cx="18" cy="18" data-target="94" fill="none" r="14" stroke="currentColor" strokeDasharray="87.96" strokeDashoffset="5.28" strokeLinecap="round" strokeWidth="3.5"></circle>
</svg>
</div>
<span className="font-label-code text-label-code text-primary font-bold">94%</span>
</div>
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-primary text-base">north_east</span>
<span className="font-headline-sm text-headline-sm font-bold text-primary">Strong Bullish Setup</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface mt-1">Bull Flag Breakout · Heavy Inflow</p>
</div>

<div className="h-12 w-full pt-2">
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
<path d="M0,28 Q30,22 50,15 T80,12 T100,4" fill="none" stroke="#5ddba0" strokeWidth="2.5"></path>
<circle className="animate-pulse" cx="100" cy="4" fill="#5ddba0" r="3"></circle>
</svg>
</div>
</div>

<div className="mini-card hover-lift-card p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between gap-space-md border border-surface-container hover:border-outline-variant/60 transition-all cursor-pointer">
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-on-surface-variant uppercase tracking-wider">1 Hour View</span>

<div className="flex items-center gap-1.5 px-2 py-1 rounded bg-surface-container-high">
<div className="relative w-4 h-4">
<svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
<circle className="text-surface-variant" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeWidth="3.5"></circle>
<circle className="mini-ring-circle text-primary transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" cx="18" cy="18" data-target="88" fill="none" r="14" stroke="currentColor" strokeDasharray="87.96" strokeDashoffset="10.56" strokeLinecap="round" strokeWidth="3.5"></circle>
</svg>
</div>
<span className="font-label-code text-label-code text-primary font-bold">88%</span>
</div>
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-primary text-base">north</span>
<span className="font-headline-sm text-headline-sm font-semibold text-primary">Bullish Trend Alignment</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Firmly above VWAP &amp; 50 SMA</p>
</div>

<div className="h-12 w-full pt-2">
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
<path d="M0,25 Q35,26 60,18 T100,8" fill="none" stroke="#5ddba0" strokeWidth="2"></path>
<circle cx="100" cy="8" fill="#5ddba0" r="2.5"></circle>
</svg>
</div>
</div>

<div className="mini-card hover-lift-card p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between gap-space-md border border-surface-container hover:border-outline-variant/60 transition-all cursor-pointer">
<div className="flex items-center justify-between">
<span className="font-label-code text-label-code text-on-surface-variant uppercase tracking-wider">1 Day (Macro)</span>

<div className="flex items-center gap-1.5 px-2 py-1 rounded bg-surface-container-high">
<div className="relative w-4 h-4">
<svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
<circle className="text-surface-variant" cx="18" cy="18" fill="none" r="14" stroke="currentColor" strokeWidth="3.5"></circle>
<circle className="mini-ring-circle text-primary transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" cx="18" cy="18" data-target="91" fill="none" r="14" stroke="currentColor" strokeDasharray="87.96" strokeDashoffset="7.92" strokeLinecap="round" strokeWidth="3.5"></circle>
</svg>
</div>
<span className="font-label-code text-label-code text-primary font-bold">91%</span>
</div>
</div>
<div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-primary text-base">trending_up</span>
<span className="font-headline-sm text-headline-sm font-semibold text-primary">Sustained Uptrend</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Breakout from 3-week base</p>
</div>

<div className="h-12 w-full pt-2">
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
<path d="M0,22 Q25,28 50,15 T85,10 T100,5" fill="none" stroke="#5ddba0" strokeWidth="2"></path>
<circle cx="100" cy="5" fill="#5ddba0" r="2.5"></circle>
</svg>
</div>
</div>
</div>
</section>

<div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Option Chain Walls</h3>
<div className="space-y-2">
<div className="flex items-center justify-between text-body-sm">
<span className="text-on-surface-variant">Max Call OI (Resistance):</span>
<span className="font-label-numeric text-label-numeric font-bold text-secondary">₹3,000 CE (42.1L OI)</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary h-full w-[85%] rounded-full"></div>
</div>
<div className="flex items-center justify-between text-body-sm pt-2">
<span className="text-on-surface-variant">Max Put OI (Support):</span>
<span className="font-label-numeric text-label-numeric font-bold text-primary">₹2,900 PE (51.8L OI)</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-primary h-full w-[96%] rounded-full"></div>
</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant/80 mt-1">Implied trading pocket: ₹2,900 - ₹3,000 with bullish upward skew.</p>
</div>
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Nifty 50 Weighting</h3>
<div className="flex items-baseline justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">Index Contribution:</span>
<span className="font-headline-md text-headline-md font-bold text-primary">+24.8 pts</span>
</div>
<div className="flex items-center gap-space-md">
<div className="flex-1 p-space-sm rounded bg-surface-container flex flex-col">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Index Weight</span>
<span className="font-label-numeric text-label-numeric font-semibold text-on-surface">9.12% (#2)</span>
</div>
<div className="flex-1 p-space-sm rounded bg-surface-container flex flex-col">
<span className="font-label-code text-label-code text-on-surface-variant uppercase">Correlation</span>
<span className="font-label-numeric text-label-numeric font-semibold text-primary">0.91 vs NIFTY</span>
</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant/80">Leading driver of today's benchmark performance.</p>
</div>
<div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
<h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Active Sector Breadth</h3>
<div className="flex items-center justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">Energy Sector Adv/Dec:</span>
<span className="font-label-code text-label-code text-primary font-bold">9 ADV · 1 DEC</span>
</div>
<div className="flex flex-wrap gap-1.5">
<span className="px-2 py-1 rounded bg-surface-container font-label-code text-label-code text-primary">ONGC +3.4%</span>
<span className="px-2 py-1 rounded bg-surface-container font-label-code text-label-code text-primary">NTPC +2.1%</span>
<span className="px-2 py-1 rounded bg-surface-container font-label-code text-label-code text-primary">BPCL +1.8%</span>
<span className="px-2 py-1 rounded bg-surface-container font-label-code text-label-code text-secondary">POWERGRID -0.4%</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant/80">Broad-based participation validates single-stock momentum.</p>
</div>
</div>

<footer className="mt-space-lg p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-md text-body-sm text-on-surface-variant/80">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-base">info</span>
<span>Educational intelligence &amp; statistical tracking only — not investment advice. Past performance does not guarantee future results. SEBI RA Disclosures apply.</span>
</div>
<div className="flex items-center gap-space-md shrink-0 font-label-code text-label-code uppercase">
<Link className="text-on-surface-variant hover:text-primary transition-colors" to="/model-methodology">Model Methodology</Link>
<span className="text-surface-container-highest">·</span>
<Link className="text-on-surface-variant hover:text-primary transition-colors" to="/risk-disclosures">Risk Disclosures</Link>
<span className="text-surface-container-highest">·</span>
<Link className="text-on-surface-variant hover:text-primary transition-colors" to="/nse-feed-terms">NSE Feed Terms</Link>
</div>
</footer>
</div>
</div>
  );
}
