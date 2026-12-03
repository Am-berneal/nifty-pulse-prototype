// Ported from the static HTML prototype's subscription.html.

export type PlanFeature = { label: string; included: boolean };

export type Plan = {
  tier: string;
  name: string;
  description: string;
  monthly: number;
  annual: number;
  annualNote: string;
  features: PlanFeature[];
  accent: "primary" | "secondary" | "neutral";
  popular?: boolean;
  current?: boolean;
  ctaLabel: string;
};

export const PLANS: Plan[] = [
  {
    tier: "Tier 01",
    name: "Free · Essential Setup",
    description: "Core market scanner, standard NSE EOD scans, and basic indicators.",
    monthly: 0,
    annual: 0,
    annualNote: "Billed monthly",
    accent: "neutral",
    ctaLabel: "Downgrade to Free",
    features: [
      { label: "Standard 15-min delayed NSE/BSE feeds", included: true },
      { label: "Up to 5 watchlist contracts", included: true },
      { label: "2 basic price alerts (email only)", included: true },
      { label: "Zero-codebase confluence signals", included: false },
      { label: "No broker API/execution bridge", included: false },
    ],
  },
  {
    tier: "Tier 02",
    name: "Pro · Institutional Intelligence",
    description: "Engineered for active intraday scalpers, options buyers & algorithmic traders.",
    monthly: 4999,
    annual: 4166,
    annualNote: "Billed ₹49,992 annually (save ₹10,008)",
    accent: "primary",
    popular: true,
    current: true,
    ctaLabel: "Current Plan Active",
    features: [
      { label: "Real-time tick-by-tick NSE feed & order book", included: true },
      { label: "Unlimited watchlist & custom heatmap filters", included: true },
      { label: "25 sub-second Camarilla breakout alerts", included: true },
      { label: "Multi-timeframe depth & Option Greeks surface", included: true },
      { label: "Webhook dispatches to Zerodha, Dhan, Upstox", included: true },
    ],
  },
  {
    tier: "Tier 03",
    name: "Institutional · Alpha Engine",
    description: "Full quantitative pipeline, multi-seat terminals, and raw colocation stream.",
    monthly: 14999,
    annual: 12499,
    annualNote: "Billed ₹1,49,988 annually (save ₹29,988)",
    accent: "secondary",
    ctaLabel: "Upgrade to Institutional",
    features: [
      { label: "Everything included in Pro", included: true },
      { label: "Dedicated colocation tunnel & raw FIX protocol", included: true },
      { label: "Custom ML momentum models & order-flow data", included: true },
      { label: "Multi-trader seat allocation (up to 5 concurrent)", included: true },
      { label: "Dedicated quant engineer & guaranteed 15-min SLA", included: true },
    ],
  },
];

export type Invoice = {
  id: string;
  date: string;
  description: string;
  method: string;
  amount: string;
  status: "Paid" | "Refunded";
};

export const INVOICES: Invoice[] = [
  {
    id: "INV-2024-011",
    date: "Nov 14, 2024",
    description: "Pro Annual Membership (12 Months) + GST @ 18%",
    method: "HDFC Bank ···· 6492",
    amount: "₹56,628.20",
    status: "Paid",
  },
  {
    id: "INV-2023-086",
    date: "Jun 02, 2024",
    description: "Pro Annual Membership Renewal + GST @ 18%",
    method: "UPI ···· @oksbi",
    amount: "₹14,160.00",
    status: "Paid",
  },
  {
    id: "INV-2023-009",
    date: "Sep 20, 2023",
    description: "Add-on: 5 Custom Confluence Webhook Streams",
    method: "HDFC Bank ···· 6492",
    amount: "₹2,950.00",
    status: "Refunded",
  },
];
