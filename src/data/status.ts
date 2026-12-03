// Ported from the static HTML prototype's status.html.

export type StatTile = { label: string; value: string };

export const STAT_TILES: StatTile[] = [
  { label: "30-Day Uptime", value: "99.94%" },
  { label: "Avg. Feed Latency", value: "180ms" },
  { label: "Incidents (90d)", value: "3" },
  { label: "Longest Incident", value: "13 min" },
];

export type Incident = {
  title: string;
  timeframe: string;
  status: string;
  description: string;
  footer: string;
};

export const INCIDENTS: Incident[] = [
  {
    title: "Delayed quote refresh on NSE feed",
    timeframe: "12 Nov 2026 · 11:28 AM – 11:41 AM IST · 13 minutes",
    status: "Resolved",
    description:
      "A network connectivity issue at our upstream data vendor caused intermittent delays in quote refresh for a subset of Nifty 500 symbols. Prediction confidence scores and historical analytics were unaffected. No action is needed from users.",
    footer: "Root cause: Network connectivity · Segment: Live price feed only",
  },
  {
    title: "Brief dashboard load slowdown",
    timeframe: "03 Nov 2026 · 09:52 AM – 09:58 AM IST · 6 minutes",
    status: "Resolved",
    description:
      "A third-party CDN provider experienced a global outage affecting static asset delivery, slowing initial dashboard loads for some users. No data was lost or incorrect; the issue was isolated to page-load speed.",
    footer: "Root cause: CDN / infrastructure vendor · Segment: Page load performance",
  },
  {
    title: "Confluence signal recompute delay",
    timeframe: "22 Oct 2026 · 02:47 PM – 2:51 PM IST · 4 minutes",
    status: "Resolved",
    description:
      "A scheduled model-refresh job on a small server silo briefly delayed confidence-score updates for ~180 symbols. Prices and existing signals continued to display correctly throughout.",
    footer: "Root cause: Scheduled process contention · Segment: AI confidence scoring",
  },
];
