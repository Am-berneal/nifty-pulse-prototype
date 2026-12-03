// Ported from the static HTML prototype's dashboard.html. Values are
// illustrative sample data for the prototype, not live market data.

export type Sentiment = "Bullish" | "Bearish" | "Neutral";

export type SectorTile = {
  name: string;
  changePct: string;
  changeClass: string;
  directionLabel: string;
  tierLabel: string;
  tierClass: string;
  barClass: string;
  barWidth: number;
};

export const SECTORS: SectorTile[] = [
  {
    name: "ENERGY",
    changePct: "+2.85%",
    changeClass: "text-primary",
    directionLabel: "91% Bullish",
    tierLabel: "Strong Mom.",
    tierClass: "bg-primary/10 text-primary",
    barClass: "bg-primary",
    barWidth: 91,
  },
  {
    name: "BANKING",
    changePct: "+2.18%",
    changeClass: "text-primary",
    directionLabel: "84% Bullish",
    tierLabel: "Bullish Bias",
    tierClass: "bg-primary/10 text-primary",
    barClass: "bg-primary",
    barWidth: 84,
  },
  {
    name: "AUTO",
    changePct: "+1.64%",
    changeClass: "text-primary",
    directionLabel: "72% Bullish",
    tierLabel: "Expansion",
    tierClass: "bg-primary/10 text-primary",
    barClass: "bg-primary",
    barWidth: 72,
  },
  {
    name: "METALS",
    changePct: "+0.94%",
    changeClass: "text-primary",
    directionLabel: "61% Bullish",
    tierLabel: "Steady",
    tierClass: "bg-surface-container-highest text-on-surface-variant",
    barClass: "bg-primary",
    barWidth: 61,
  },
  {
    name: "PHARMA",
    changePct: "+0.12%",
    changeClass: "text-on-surface-variant",
    directionLabel: "51% Neutral",
    tierLabel: "Consolidate",
    tierClass: "bg-surface-container-highest text-on-surface-variant",
    barClass: "bg-surface-bright",
    barWidth: 50,
  },
  {
    name: "FMCG",
    changePct: "-0.85%",
    changeClass: "text-secondary",
    directionLabel: "58% Bearish",
    tierLabel: "Mild Drag",
    tierClass: "bg-secondary/10 text-secondary",
    barClass: "bg-secondary",
    barWidth: 58,
  },
  {
    name: "IT",
    changePct: "-1.45%",
    changeClass: "text-secondary",
    directionLabel: "68% Bearish",
    tierLabel: "Corrective",
    tierClass: "bg-secondary/10 text-secondary",
    barClass: "bg-secondary",
    barWidth: 68,
  },
];

export type TfDot = { label: string; cls: string };
export type Metric = { label: string; value: string };

export type DashboardCard = {
  ticker: string;
  sentiment: Sentiment;
  company: string;
  confidence: number;
  price: string;
  change: string;
  sparkPath: string;
  confluenceLabel: string;
  tfDots: TfDot[];
  metrics: Metric[];
};

export const DASHBOARD_CARDS: DashboardCard[] = [
  {
    ticker: "RELIANCE",
    sentiment: "Bullish",
    company: "Reliance Industries Ltd · Energy",
    confidence: 94,
    price: "₹2,948.50",
    change: "+1.92%",
    sparkPath: "M 0,38 Q 40,32 75,35 T 150,22 T 225,18 L 300,6",
    confluenceLabel: "4/4 Full Vector",
    tfDots: [
      { label: "5m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "15m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1h", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1D", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
    ],
    metrics: [
      { label: "RSI", value: "64.2" },
      { label: "VOL BRK", value: "2.8x" },
      { label: "PIVOT", value: "₹2,910" },
    ],
  },
  {
    ticker: "HDFCBANK",
    sentiment: "Bullish",
    company: "HDFC Bank Ltd · Banking",
    confidence: 88,
    price: "₹1,684.20",
    change: "+1.45%",
    sparkPath: "M 0,42 Q 50,38 90,26 T 180,28 T 240,16 L 300,10",
    confluenceLabel: "Institutional Inflow",
    tfDots: [
      { label: "5m", cls: "bg-primary" },
      { label: "15m", cls: "bg-primary" },
      { label: "1h", cls: "bg-primary" },
      { label: "1D", cls: "bg-primary" },
    ],
    metrics: [
      { label: "VWAP", value: "₹1,672" },
      { label: "DELIV", value: "68%" },
      { label: "SIG", value: "MACD CROSS" },
    ],
  },
  {
    ticker: "INFY",
    sentiment: "Bearish",
    company: "Infosys Ltd · IT Services",
    confidence: 82,
    price: "₹1,512.10",
    change: "-1.80%",
    sparkPath: "M 0,8 Q 50,14 110,20 T 200,32 T 260,38 L 300,44",
    confluenceLabel: "3/4 Bearish Alignment",
    tfDots: [
      { label: "5m", cls: "bg-secondary" },
      { label: "15m", cls: "bg-secondary" },
      { label: "1h", cls: "bg-secondary" },
      { label: "1D", cls: "bg-surface-bright" },
    ],
    metrics: [
      { label: "RSI", value: "38.4" },
      { label: "DOWNSIDE", value: "₹1,480" },
      { label: "OBV", value: "DIVERGENCE" },
    ],
  },
  {
    ticker: "TATAMOTORS",
    sentiment: "Bullish",
    company: "Tata Motors Ltd · Auto",
    confidence: 91,
    price: "₹988.75",
    change: "+2.65%",
    sparkPath: "M 0,44 Q 60,40 120,32 T 220,18 L 300,4",
    confluenceLabel: "Vol Surge +310%",
    tfDots: [
      { label: "5m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "15m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1h", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1D", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
    ],
    metrics: [
      { label: "ATR", value: "18.2" },
      { label: "ORDER BOOK", value: "+42% BIDS" },
      { label: "NEXT PIVOT", value: "₹1,015" },
    ],
  },
  {
    ticker: "SUNPHARMA",
    sentiment: "Neutral",
    company: "Sun Pharmaceutical Ind. · Healthcare",
    confidence: 52,
    price: "₹1,640.00",
    change: "+0.08%",
    sparkPath: "M 0,24 Q 40,16 80,26 T 160,22 T 240,26 L 300,24",
    confluenceLabel: "Range Bound",
    tfDots: [
      { label: "5m", cls: "bg-surface-bright" },
      { label: "15m", cls: "bg-primary/70" },
      { label: "1h", cls: "bg-surface-bright" },
      { label: "1D", cls: "bg-secondary/70" },
    ],
    metrics: [
      { label: "BB SQUEEZE", value: "ACTIVE" },
      { label: "VOLATILITY", value: "CONTRACTION" },
      { label: "RANGE", value: "1620-1660" },
    ],
  },
  {
    ticker: "ICICIBANK",
    sentiment: "Bullish",
    company: "ICICI Bank Ltd · Banking",
    confidence: 86,
    price: "₹1,215.30",
    change: "+1.78%",
    sparkPath: "M 0,40 L 70,40 L 70,28 L 160,28 L 160,18 L 240,18 L 240,8 L 300,8",
    confluenceLabel: "Daily Pivot Retest",
    tfDots: [
      { label: "5m", cls: "bg-primary" },
      { label: "15m", cls: "bg-primary" },
      { label: "1h", cls: "bg-primary" },
      { label: "1D", cls: "bg-primary" },
    ],
    metrics: [
      { label: "RS", value: "1.4x" },
      { label: "DERIV", value: "CALL UNWIND" },
      { label: "BREAKOUT", value: "CONFIRMED" },
    ],
  },
  {
    ticker: "TCS",
    sentiment: "Bearish",
    company: "Tata Consultancy Services · IT",
    confidence: 76,
    price: "₹3,890.00",
    change: "-1.12%",
    sparkPath: "M 0,12 L 60,18 L 120,16 L 190,30 L 250,28 L 300,42",
    confluenceLabel: "Testing 200 SMA",
    tfDots: [
      { label: "5m", cls: "bg-secondary" },
      { label: "15m", cls: "bg-secondary" },
      { label: "1h", cls: "bg-secondary" },
      { label: "1D", cls: "bg-surface-bright" },
    ],
    metrics: [
      { label: "PCR", value: "0.65" },
      { label: "SECTOR", value: "HEAVY DRAG" },
      { label: "SMA 200", value: "₹3,875" },
    ],
  },
  {
    ticker: "LT",
    sentiment: "Bullish",
    company: "Larsen & Toubro Ltd · Infra",
    confidence: 89,
    price: "₹3,620.45",
    change: "+1.30%",
    sparkPath: "M 0,36 Q 70,30 130,22 T 210,24 T 270,12 L 300,10",
    confluenceLabel: "15m Flag Breakout",
    tfDots: [
      { label: "5m", cls: "bg-primary" },
      { label: "15m", cls: "bg-primary" },
      { label: "1h", cls: "bg-primary" },
      { label: "1D", cls: "bg-primary" },
    ],
    metrics: [
      { label: "DELIV", value: "SPIKE 2.1x" },
      { label: "PATTERN", value: "BULL FLAG" },
      { label: "VWAP", value: "₹3,595" },
    ],
  },
  {
    ticker: "AXISBANK",
    sentiment: "Bullish",
    company: "Axis Bank Ltd · Private Banking",
    confidence: 90,
    price: "₹1,142.30",
    change: "+0.95%",
    sparkPath: "M 0,38 Q 40,32 75,35 T 150,22 T 225,18 L 300,6",
    confluenceLabel: "4/4 Full Vector",
    tfDots: [
      { label: "5m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "15m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1h", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1D", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
    ],
    metrics: [
      { label: "RSI", value: "58.6" },
      { label: "VOL BRK", value: "2.1x" },
      { label: "PIVOT", value: "₹1,130" },
    ],
  },
  {
    ticker: "HCLTECH",
    sentiment: "Bearish",
    company: "HCL Technologies Ltd · IT Services",
    confidence: 79,
    price: "₹1,825.60",
    change: "-0.45%",
    sparkPath: "M 0,12 L 60,18 L 120,16 L 190,30 L 250,28 L 300,42",
    confluenceLabel: "Testing 200 SMA",
    tfDots: [
      { label: "5m", cls: "bg-secondary" },
      { label: "15m", cls: "bg-secondary" },
      { label: "1h", cls: "bg-secondary" },
      { label: "1D", cls: "bg-surface-bright" },
    ],
    metrics: [
      { label: "PCR", value: "0.71" },
      { label: "SECTOR", value: "MUTED DEALS" },
      { label: "SMA 200", value: "₹1,840" },
    ],
  },
  {
    ticker: "MARUTI",
    sentiment: "Bullish",
    company: "Maruti Suzuki India Ltd · Auto",
    confidence: 95,
    price: "₹12,480.00",
    change: "+2.10%",
    sparkPath: "M 0,38 Q 40,32 75,35 T 150,22 T 225,18 L 300,6",
    confluenceLabel: "4/4 Full Vector",
    tfDots: [
      { label: "5m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "15m", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1h", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
      { label: "1D", cls: "bg-primary shadow-[0_0_8px_rgba(93,219,160,0.5)]" },
    ],
    metrics: [
      { label: "RSI", value: "67.9" },
      { label: "VOL BRK", value: "3.1x" },
      { label: "PIVOT", value: "₹12,250" },
    ],
  },
  {
    ticker: "ASIANPAINT",
    sentiment: "Bearish",
    company: "Asian Paints Ltd · Consumer Durables",
    confidence: 83,
    price: "₹2,340.50",
    change: "-1.22%",
    sparkPath: "M 0,12 L 60,18 L 120,16 L 190,30 L 250,28 L 300,42",
    confluenceLabel: "Testing 200 SMA",
    tfDots: [
      { label: "5m", cls: "bg-secondary" },
      { label: "15m", cls: "bg-secondary" },
      { label: "1h", cls: "bg-secondary" },
      { label: "1D", cls: "bg-surface-bright" },
    ],
    metrics: [
      { label: "PCR", value: "0.58" },
      { label: "SECTOR", value: "MARGIN PRESSURE" },
      { label: "SMA 200", value: "₹2,390" },
    ],
  },
  {
    ticker: "BAJFINANCE",
    sentiment: "Neutral",
    company: "Bajaj Finance Ltd · NBFC",
    confidence: 64,
    price: "₹7,140.00",
    change: "+0.45%",
    sparkPath: "M 0,16 L 60,34 L 120,20 L 180,30 L 240,22 L 300,26",
    confluenceLabel: "Compression Zone",
    tfDots: [
      { label: "5m", cls: "bg-primary/80" },
      { label: "15m", cls: "bg-primary/80" },
      { label: "1h", cls: "bg-surface-bright" },
      { label: "1D", cls: "bg-surface-bright" },
    ],
    metrics: [
      { label: "ADX", value: "19.8" },
      { label: "VOLATILITY", value: "IMPEN. SPIKE" },
      { label: "SETUP", value: "TRIANGLE" },
    ],
  },
];

export const SENTIMENT_STYLES: Record<
  Sentiment,
  { tag: string; ring: string; spark: string; hoverClass: string; borderHoverClass: string }
> = {
  Bullish: {
    tag: "bg-primary/15 text-primary",
    ring: "text-primary",
    spark: "#5ddba0",
    hoverClass: "bullish-hover",
    borderHoverClass: "hover:border-primary/40",
  },
  Bearish: {
    tag: "bg-secondary/15 text-secondary",
    ring: "text-secondary",
    spark: "#aec6ff",
    hoverClass: "bearish-hover",
    borderHoverClass: "hover:border-secondary/40",
  },
  Neutral: {
    tag: "bg-surface-variant text-on-surface-variant",
    ring: "text-on-surface-variant",
    spark: "#9e8e7c",
    hoverClass: "neutral-hover",
    borderHoverClass: "hover:border-surface-variant/80",
  },
};
