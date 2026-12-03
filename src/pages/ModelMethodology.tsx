import { useToast } from "../components/Toast";

function Card({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div
      className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function StatBox({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "primary" }) {
  return (
    <div className="rounded-lg border border-surface-container-high p-space-sm">
      <p className="font-label-code text-[9px] text-on-surface-variant uppercase">{label}</p>
      <p className={`font-label-numeric text-[13px] mt-0.5 ${tone === "primary" ? "text-primary" : "text-on-surface"}`}>
        {value}
      </p>
    </div>
  );
}

const DATA_INPUTS = [
  { source: "Raw Tick Data", feature: "VWAP_DELTA", refresh: "Tick-by-tick" },
  { source: "Order Book Depth", feature: "BOOK_PRESSURE_IMBALANCE", refresh: "100ms" },
  { source: "Confluence Engine", feature: "SIGNAL_SCORE", refresh: "1s" },
  { source: "Calibration Signal", feature: "PROB_CALIBRATED", refresh: "On score update" },
];

const TIMEFRAME_ROWS = [
  { tf: "15m", signal: "Micro-Breakout Momentum", gate: "Close > 20 EMA + Vol > 1.2x avg", weight: "35%" },
  { tf: "1H", signal: "Trend Continuation Marker (50 EMA)", gate: "Slope > 0 for 3 consecutive candles", weight: "25%" },
  { tf: "4-Hour", signal: "Institutional Positioning Cluster (VWAP)", gate: "Price within 0.3% of VWAP band", weight: "20%" },
  { tf: "Daily", signal: "Macro Trend Gate (200 EMA Liquidity)", gate: "Above 200 EMA with rising volume profile", weight: "20%" },
];

const LIMITATIONS = [
  {
    title: "Event-Risk Volatility Spikes",
    body: "Budget days, RBI policy announcements, and global macro shocks can briefly invalidate the model's historical pattern assumptions.",
  },
  {
    title: "Market Order Sweeps",
    body: "Large institutional sweep orders can temporarily distort order-book pressure readings used by the confluence engine.",
  },
  {
    title: "Gateway Queue Variance",
    body: "Exchange gateway queuing during extreme volume can introduce a few hundred milliseconds of signal dispatch delay.",
  },
];

export default function ModelMethodology() {
  const { showToast } = useToast();
  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Model Methodology & Signal Mechanics</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Mathematical and statistical foundations, confluence scoring pipeline, and empirical backtest telemetry
            powering every Nifty Pulse signal.
          </p>
        </div>
        <button
          type="button"
          onClick={() => showToast("Downloading whitepaper PDF")}
          className="shrink-0 px-3.5 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all np-pressable"
        >
          Request Full Whitepaper
        </button>
      </div>

      <div className="np-card-enter rounded-xl border border-primary/30 bg-primary/5 p-space-md flex items-start gap-space-sm">
        <span className="material-symbols-outlined text-primary mt-0.5">info</span>
        <p className="font-body-sm text-[11px] text-on-surface-variant">
          This is a statistical model, not investment advice. Confidence scores describe historical pattern
          alignment, not guaranteed future outcomes — see{" "}
          <a className="text-primary hover:underline" href="/risk-disclosures">
            Risk Disclosures
          </a>
          .
        </p>
      </div>

      <Card delay={0.03}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">01 · Data Inputs & Colocation Feeds</h2>
          <span className="font-label-code text-[10px] text-primary uppercase tracking-wider">Live On Exchange</span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Our signal engine ingests a consolidated pipeline from exchange tick data, derivatives open interest, and
          dark-pool flow monitoring to build a holistic liquidity picture before any scoring occurs.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-sm">
          <StatBox label="NSE F&O Level" value="Level 3 Depth" />
          <StatBox label="OI Change Detection" value="Sub-second" />
          <StatBox label="Dark Pool Flow Monitor" value="Enabled" />
          <StatBox label="Colocation Latency" value="1.3ms" tone="primary" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th className="pb-2 pr-3">Input Source</th>
                <th className="pb-2 pr-3">Feature Extracted</th>
                <th className="pb-2 pr-3">Refresh</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
              {DATA_INPUTS.map((row) => (
                <tr key={row.source} className="hover:bg-surface-container transition-colors">
                  <td className="py-2 pr-3 text-on-surface">{row.source}</td>
                  <td className="py-2 pr-3 font-label-code text-[11px] text-secondary">{row.feature}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{row.refresh}</td>
                  <td className="py-2">
                    <span className="px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card delay={0.06}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">02 · Confluence Scoring Engine</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          The engine aggregates independently-normalized factor scores (RSI band alignment, VWAP positioning, EMA
          slope, Order Book Pressure, Liquidity depth) into a single weighted composite, bounded between 0–100.
        </p>
        <pre className="rounded-lg bg-surface-container-lowest border border-surface-container-high p-space-md overflow-x-auto font-label-code text-[11px] text-on-surface-variant leading-relaxed">
          <code>
            <span className="text-secondary">def</span> <span className="text-primary">confluence_score</span>
            {"(factors):\n"}
            {"    weights = {"}
            <span className="text-on-surface">'rsi_align'</span>
            {": 0.22, "}
            <span className="text-on-surface">'vwap_pos'</span>
            {": 0.20,\n               "}
            <span className="text-on-surface">'ema_slope'</span>
            {": 0.18, "}
            <span className="text-on-surface">'book_pressure'</span>
            {": 0.24,\n               "}
            <span className="text-on-surface">'liquidity_depth'</span>
            {": 0.16}\n    raw = "}
            <span className="text-secondary">sum</span>
            {"(factors[k] * w "}
            <span className="text-secondary">for</span>
            {" k, w "}
            <span className="text-secondary">in</span>
            {" weights.items())\n    "}
            <span className="text-secondary">return</span>
            {" isotonic_calibrate(raw) * 100"}
          </code>
        </pre>
      </Card>

      <Card delay={0.09}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">03 · Timeframe Alignment Logic & Gating</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          A signal is only surfaced when multiple timeframes gate in the same direction, suppressing noisy
          single-timeframe triggers that lack structural conviction.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th className="pb-2 pr-3">Timeframe</th>
                <th className="pb-2 pr-3">Primary Signal</th>
                <th className="pb-2 pr-3">Gate Condition</th>
                <th className="pb-2">Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
              {TIMEFRAME_ROWS.map((row) => (
                <tr key={row.tf} className="hover:bg-surface-container transition-colors">
                  <td className="py-2 pr-3 text-on-surface">{row.tf}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{row.signal}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{row.gate}</td>
                  <td className="py-2 text-primary">{row.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
        <Card delay={0.1}>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            04 · Confidence Calibration (Isotonic Regression)
          </h2>
          <p className="font-body-sm text-[11px] text-on-surface-variant">
            Raw model outputs are never shown directly — an isotonic regression layer maps them to empirically
            observed win rates, so "72% confidence" reflects what actually happened historically at that score band.
          </p>
          <svg className="w-full h-32" preserveAspectRatio="none" viewBox="0 0 300 120">
            <line stroke="#432a53" strokeDasharray="4 4" x1="0" x2="300" y1="110" y2="10" />
            <polyline
              fill="none"
              points="0,112 40,98 80,80 120,62 160,46 200,32 240,18 300,8"
              stroke="#5ddba0"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
            />
          </svg>
          <div className="grid grid-cols-2 gap-space-sm">
            <StatBox label="Brier Score (Lower Better)" value="0.082" />
            <StatBox label="Expected Calibration Error" value="1.8%" />
          </div>
        </Card>

        <Card delay={0.13}>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            05 · Backtested Accuracy & Performance Telemetry
          </h2>
          <p className="font-body-sm text-[11px] text-on-surface-variant">
            Rolling 60-month backtest across all Nifty 500 constituents with realistic slippage and
            transaction-cost assumptions applied.
          </p>
          <div className="grid grid-cols-3 gap-space-sm text-center">
            <div className="rounded-lg border border-surface-container-high p-space-sm">
              <p className="font-headline-sm text-headline-sm text-primary">68.4%</p>
              <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">Win Rate</p>
            </div>
            <div className="rounded-lg border border-surface-container-high p-space-sm">
              <p className="font-headline-sm text-headline-sm text-on-surface">2.14x</p>
              <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">Profit Factor</p>
            </div>
            <div className="rounded-lg border border-surface-container-high p-space-sm">
              <p className="font-headline-sm text-headline-sm text-secondary">-4.2%</p>
              <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">Max Drawdown</p>
            </div>
          </div>
          <div className="rounded-lg border border-surface-container-high p-space-sm text-center">
            <p className="font-headline-md text-headline-md text-on-surface">142,800</p>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">
              Total Signals Backtested
            </p>
          </div>
        </Card>
      </div>

      <Card delay={0.16}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">06 · Known Limitations & Regime Drift</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-sm">
          {LIMITATIONS.map((item) => (
            <div key={item.title} className="rounded-lg border border-secondary/30 bg-secondary/5 p-space-md">
              <p className="font-label-numeric text-[12px] font-semibold text-secondary">{item.title}</p>
              <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{item.body}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
