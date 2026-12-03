// Ported from the static HTML prototype's help-support.html.

export type KnowledgeDomain = {
  icon: string;
  title: string;
  count: string;
  description: string;
  cta: string;
  toast: string;
};

export const KNOWLEDGE_DOMAINS: KnowledgeDomain[] = [
  {
    icon: "rocket_launch",
    title: "Getting Started",
    count: "12 Guides",
    description: "Terminal onboarding, multi-monitor workbench setup, and initial broker OAuth linking protocols.",
    cta: "Explore Playbooks →",
    toast: "Opening Getting Started playbooks",
  },
  {
    icon: "insights",
    title: "Confluence & AI Signals",
    count: "20 Articles",
    description:
      "Deep dive into multi-timeframe RSI bands, Volume-Weighted Average Price, Camarilla pivots and ML signal engines.",
    cta: "Quant Methodology →",
    toast: "Opening Confluence & AI Signals docs",
  },
  {
    icon: "notifications_active",
    title: "Alerts & Notifications",
    count: "16 Articles",
    description: "Sub-second webhook triggers, Telegram and Discord dispatch bots, and margin breach alert rules.",
    cta: "Webhook Setup →",
    toast: "Opening Alerts & Notifications docs",
  },
  {
    icon: "receipt_long",
    title: "Billing & Subscriptions",
    count: "9 Articles",
    description: "Invoicing, GST credit reconciliation, annual tier upgrades, and corporate NACH payment mandates.",
    cta: "Tax & Subscription →",
    toast: "Opening Billing & Subscriptions docs",
  },
  {
    icon: "api",
    title: "API & Data Feeds",
    count: "24 Articles",
    description: "WebSocket tick streaming, low-colocation endpoints, JSON schemas, and rate-limiting quotas.",
    cta: "Developer Docs →",
    toast: "Opening API & Data Feeds docs",
  },
  {
    icon: "shield",
    title: "Account & Security",
    count: "11 Articles",
    description: "Hardware 2FA keys, session management, trader identity verification, and automated API token rotation.",
    cta: "Security Protocols →",
    toast: "Opening Account & Security docs",
  },
];

export const POPULAR_SEARCHES = [
  "Zerodha Bridge Setup",
  "Confluence VWAP Formula",
  "Colocation Latency",
  "GST Invoicing",
  "Webhook Rate Limits",
];
