import { useToast } from "../components/Toast";

function Card({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div
      className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-sm"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

const POLICY_CARDS = [
  {
    icon: "speed",
    title: "Feed Latency & Update Frequency",
    body: "Pro and Institutional tiers receive tick-by-tick real-time data via colocated infrastructure. Free tier data is intentionally delayed per exchange redistribution rules.",
    tone: "default" as const,
    chips: [
      { label: "Free: 15-min delayed", tone: "neutral" as const },
      { label: "Pro/Institutional: ~180ms live", tone: "primary" as const },
    ],
  },
  {
    icon: "task_alt",
    title: "Permitted Use",
    body: "Data may be used for personal analysis, visualization, and decision support within the Nifty Pulse terminal. Display within the application for your own trading use is permitted under our vendor license.",
    tone: "default" as const,
  },
  {
    icon: "block",
    title: "Redistribution Restrictions",
    body: "Re-publishing, re-selling, screen-scraping, or redistributing raw or derived market data outside the Nifty Pulse terminal — including to third-party bots, public dashboards, or other platforms — is strictly prohibited without separate vendor licensing.",
    tone: "error" as const,
  },
  {
    icon: "copyright",
    title: "Vendor Attribution & Statutory IP",
    body: "Market data displayed is the intellectual property of NSE India Ltd., BSE Ltd., and MCX India, licensed for display through our exchange-empanelled data vendor. All trademarks remain property of their respective exchanges.",
    tone: "default" as const,
  },
];

const TIER_ROWS = [
  { entitlement: "Update Frequency", free: "15-min delayed EOD scans", pro: "Real-time tick-by-tick" },
  { entitlement: "Order Book Depth", free: "Level 1 (best bid/ask)", pro: "Level 3 full depth" },
  { entitlement: "Historical Backfill", free: "90 days", pro: "5 years" },
  { entitlement: "Webhook/API Access", free: "Not included", pro: "Included" },
];

export default function NseFeedTerms() {
  const { showToast } = useToast();
  return (
    <div className="max-w-5xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            NSE Feed Terms & Market Data Licensing Policy
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Regulatory compliance boundaries, licensing frameworks, and data distribution controls governing
            live/delayed NSE, BSE, and MCX data feeds.
          </p>
        </div>
      </div>

      <div className="np-card-enter rounded-xl border border-primary/30 bg-primary/5 p-space-md flex items-center justify-between flex-wrap gap-space-sm">
        <p className="flex items-center gap-2 font-label-numeric text-label-numeric text-on-surface">
          <span className="material-symbols-outlined text-primary">verified</span>
          Licensed real-time data feed via an exchange-empanelled market-data vendor, distributed under NSE Data
          Policy guidelines.
        </p>
        <button
          type="button"
          onClick={() => showToast("Downloading licensing certificate")}
          className="shrink-0 px-3.5 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all np-pressable"
        >
          Download Licensing Certificate
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md">
        {POLICY_CARDS.map((card, i) => (
          <div
            key={card.title}
            className={
              "np-card-enter np-hover-lift rounded-xl border p-space-lg flex flex-col gap-space-sm " +
              (card.tone === "error"
                ? "border-secondary/30 bg-secondary/5"
                : "border-surface-container-high bg-surface-container-low")
            }
            style={{ animationDelay: `${0.03 + i * 0.03}s` }}
          >
            <p
              className={
                "flex items-center gap-2 font-headline-sm text-headline-sm " +
                (card.tone === "error" ? "text-secondary" : "text-on-surface")
              }
            >
              <span
                className={`material-symbols-outlined text-lg ${card.tone === "error" ? "" : "text-primary"}`}
              >
                {card.icon}
              </span>
              {card.title}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{card.body}</p>
            {card.chips && (
              <div className="flex items-center gap-space-sm mt-1">
                {card.chips.map((chip) => (
                  <span
                    key={chip.label}
                    className={
                      "px-2 py-1 rounded-full font-label-code text-[10px] uppercase " +
                      (chip.tone === "primary"
                        ? "bg-primary/15 text-primary"
                        : "bg-surface-container-high text-on-surface-variant")
                    }
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <Card delay={0.14}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Feed Availability & Service Level Agreement
        </h2>
        <div className="grid grid-cols-3 gap-space-sm text-center">
          <div className="rounded-lg border border-surface-container-high p-space-sm">
            <p className="font-headline-sm text-headline-sm text-primary">99.9</p>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">Feed Uptime SLA</p>
          </div>
          <div className="rounded-lg border border-surface-container-high p-space-sm">
            <p className="font-headline-sm text-headline-sm text-on-surface">4.3ms</p>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">
              Colocation Hop Latency
            </p>
          </div>
          <div className="rounded-lg border border-surface-container-high p-space-sm">
            <p className="font-headline-sm text-headline-sm text-on-surface">Auto-Sync</p>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">Failover Policy</p>
          </div>
        </div>
      </Card>

      <Card delay={0.17}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Market Data Entitlements Tier Comparison
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th className="pb-2 pr-3">Entitlement</th>
                <th className="pb-2 pr-3">Free Tier</th>
                <th className="pb-2">Pro / Institutional</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
              {TIER_ROWS.map((row) => (
                <tr key={row.entitlement} className="hover:bg-surface-container transition-colors">
                  <td className="py-2 pr-3 text-on-surface">{row.entitlement}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{row.free}</td>
                  <td className="py-2 text-primary">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex items-center justify-center gap-space-md font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider flex-wrap text-center">
        <span>Licensed Feed Vendor: Exchange-Empanelled Market Data Partner</span>
        <span>NSE/BSE Direct Feed Protocols</span>
        <span>MCX Compliant Dissemination</span>
        <span>Last Reviewed: 10 Nov 2026</span>
      </div>
    </div>
  );
}
