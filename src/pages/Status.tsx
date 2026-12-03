import { INCIDENTS, STAT_TILES } from "../data/status";

export default function Status() {
  return (
    <div className="max-w-5xl mx-auto pt-space-xl flex flex-col gap-space-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">System Status & Reliability</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Live platform health, data-feed status, and a transparent incident history — published the way
          exchange-regulated brokers are required to, so you never have to guess whether a price on screen is
          real.
        </p>
      </div>

      <div className="rounded-xl border-2 border-primary/30 bg-surface-container-low p-space-lg flex items-center gap-space-md transition-colors duration-500">
        <div className="w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-primary/20 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-headline-sm text-headline-sm text-on-surface">All Systems Operational</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Live market data and confluence signals are syncing normally.
          </p>
        </div>
        <span className="font-label-code text-label-code uppercase tracking-wider text-on-surface-variant shrink-0">
          Auto-refreshing
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
        {STAT_TILES.map((tile) => (
          <div
            key={tile.label}
            className="rounded-xl border border-surface-container-high bg-surface-container-low p-space-md"
          >
            <p className="font-label-code text-label-code uppercase text-on-surface-variant">{tile.label}</p>
            <p className="font-headline-md text-headline-md text-on-surface mt-1">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Incident History</h2>
          <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
            Root-cause reports published within 14 days, per exchange disclosure norms
          </span>
        </div>

        <div className="flex flex-col gap-space-sm">
          {INCIDENTS.map((incident) => (
            <div
              key={incident.title}
              className="rounded-xl border border-surface-container-high bg-surface-container-low p-space-md flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-space-md">
                <div>
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                    {incident.title}
                  </p>
                  <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">{incident.timeframe}</p>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-label-code text-[10px] uppercase tracking-wider">
                  {incident.status}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{incident.description}</p>
              <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
                {incident.footer}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-2">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">Why we publish this</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Trading platforms run on infrastructure they don't fully control — exchange lines, order-management
          vendors, CDNs — so brief incidents happen industry-wide. Rather than let users discover a stale or
          "ghost" price on their own, Nifty Pulse surfaces feed health directly in the header (look for the
          status pill next to the search bar) and logs every incident here with its duration and root cause,
          the same way exchange-regulated brokers are required to report technical glitches to NSE/BSE/SEBI.
        </p>
      </div>
    </div>
  );
}
