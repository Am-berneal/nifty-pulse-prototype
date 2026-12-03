import { useState } from "react";
import { useToast } from "../components/Toast";

type TabKey = "general" | "notifications" | "privacy" | "accounts" | "hotkeys";

const TABS: { key: TabKey; label: string }[] = [
  { key: "general", label: "General" },
  { key: "notifications", label: "Notifications" },
  { key: "privacy", label: "Data & Privacy" },
  { key: "accounts", label: "Connected Accounts" },
  { key: "hotkeys", label: "Hotkeys" },
];

const TIMEFRAMES = ["1m", "5m", "15m", "60m", "1D"];
const ACCENTS: { key: string; label: string; cls: string }[] = [
  { key: "amber", label: "Amber", cls: "bg-primary" },
  { key: "cyan", label: "Cyan", cls: "bg-secondary" },
  { key: "emerald", label: "Emerald", cls: "bg-[#5ddba0]" },
  { key: "rose", label: "Rosequartz", cls: "bg-[#f29fb0]" },
];

type Trigger = {
  icon: string;
  iconClass: string;
  title: string;
  badge: string;
  badgeClass: string;
  description: string;
  defaultOn: boolean;
};

const TRIGGERS: Trigger[] = [
  {
    icon: "bolt",
    iconClass: "text-primary",
    title: "Confluence Momentum Signals",
    badge: "Webhook Ready",
    badgeClass: "bg-primary/15 text-primary",
    description:
      "Instant notification when multi-timeframe RSI (5), Volume-Weighted Average Price (VWAP), and 20/50 EMA converge.",
    defaultOn: true,
  },
  {
    icon: "trending_up",
    iconClass: "text-secondary",
    title: "Critical Price & Pivot Breakouts",
    badge: "Instant Push",
    badgeClass: "bg-secondary/15 text-secondary",
    description:
      "Alert when Nifty 50 or Bank Nifty crosses daily Camarilla H4/L4 pivots or historical 20-day high/low boundaries.",
    defaultOn: true,
  },
  {
    icon: "account_balance",
    iconClass: "text-on-surface-variant",
    title: "Institutional Sector Rotation Flow",
    badge: "Telegram + Push",
    badgeClass: "bg-surface-container-high text-on-surface-variant",
    description:
      "Periodic alert when institutional capital shifts dominantly between Nifty IT, Bank, Auto, and FMCG constituents.",
    defaultOn: true,
  },
  {
    icon: "mail",
    iconClass: "text-on-surface-variant",
    title: "Daily Post-Market Intelligence Digest",
    badge: "Email",
    badgeClass: "bg-surface-container-high text-on-surface-variant",
    description: "End-of-day market brief, Open Interest shifts, PCR, and NSE F&O bulletin dispatched at 4:00 PM IST.",
    defaultOn: false,
  },
  {
    icon: "warning",
    iconClass: "text-error",
    title: "Extreme Volatility Surge (India VIX Spike)",
    badge: "Flash Alert",
    badgeClass: "bg-error/15 text-error",
    description: "Immediate escalation notification whenever India VIX spikes >4.0% within any rolling 15-minute candle.",
    defaultOn: true,
  },
];

function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="np-switch shrink-0 ml-space-md">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="np-switch-track" />
      <span className="np-switch-thumb" />
    </label>
  );
}

function StubPanel({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-surface-container-high bg-surface-container-low p-space-xl text-center">
      <span className="material-symbols-outlined text-3xl text-on-surface-variant">{icon}</span>
      <p className="font-label-numeric text-label-numeric text-on-surface mt-2">{title}</p>
      <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{body}</p>
    </div>
  );
}

export default function Settings() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<TabKey>("general");
  const [theme, setTheme] = useState("obsidian");
  const [accent, setAccent] = useState("amber");
  const [compact, setCompact] = useState(true);
  const [timeframe, setTimeframe] = useState("15m");
  const [currency, setCurrency] = useState<"inr" | "usd">("inr");
  const [layout, setLayout] = useState<"quad" | "single">("quad");
  const [triggers, setTriggers] = useState(() => Object.fromEntries(TRIGGERS.map((t) => [t.title, t.defaultOn])));

  return (
    <div className="max-w-7xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Settings</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Manage terminal preferences, real-time alert thresholds, and connected execution brokerages.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-surface-container-high overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={
              "np-tab-btn px-3.5 py-2.5 font-label-numeric text-label-numeric whitespace-nowrap border-b-2 " +
              (tab === t.key
                ? "font-semibold text-primary border-primary"
                : "text-on-surface-variant border-transparent hover:text-on-surface")
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "general" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-space-lg">
          <div className="xl:col-span-2 flex flex-col gap-space-lg">
            <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">General Preferences</h2>
                <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
                  UI Engine 4.3
                </span>
              </div>

              <div>
                <p className="font-label-numeric text-label-numeric font-semibold text-on-surface mb-2">
                  Appearance & Interface Ergonomics
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant mb-3">
                  Configure your luminance, crosshairs, active states, and breakouts.
                </p>
                <div className="grid grid-cols-2 gap-space-sm">
                  <button
                    type="button"
                    onClick={() => setTheme("obsidian")}
                    className={
                      "np-pressable text-left rounded-lg border-2 p-space-md transition-all " +
                      (theme === "obsidian" ? "border-primary bg-surface-container" : "border-surface-container-high bg-surface-container")
                    }
                  >
                    <div className="h-10 rounded bg-surface-container-lowest border border-surface-container-high mb-2" />
                    <p className="font-label-numeric text-[12px] font-semibold text-on-surface">Obsidian Dark</p>
                    <p className="font-label-code text-[9px] text-primary uppercase tracking-wider mt-0.5">Active</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast("Vapor Light theme is coming soon")}
                    className="np-pressable text-left rounded-lg border-2 border-surface-container-high bg-surface-container p-space-md transition-all opacity-60"
                  >
                    <div className="h-10 rounded bg-[#e9e9ee] border border-surface-container-high mb-2" />
                    <p className="font-label-numeric text-[12px] font-semibold text-on-surface">Vapor Light</p>
                    <p className="font-label-code text-[9px] text-on-surface-variant uppercase tracking-wider mt-0.5">
                      High-luminance daylight
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <p className="font-label-numeric text-label-numeric font-semibold text-on-surface mb-2">
                  Default Accent Tone
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant mb-3">
                  Used for triggers, crosshairs, active states, and breakouts.
                </p>
                <div className="flex items-center gap-space-sm">
                  {ACCENTS.map((a) => (
                    <button
                      key={a.key}
                      type="button"
                      aria-label={a.label}
                      onClick={() => setAccent(a.key)}
                      className={
                        `np-pressable w-7 h-7 rounded-full ${a.cls} ring-2 ring-offset-2 ring-offset-surface-container-low transition-all ` +
                        (accent === a.key ? "ring-primary" : "ring-transparent")
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-surface-container-high p-space-md">
                <div>
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                    High-Density Compact Grid
                  </p>
                  <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                    Reduces vertical row padding to fit more chart rows for multi-screen trading desks.
                  </p>
                </div>
                <Switch checked={compact} onChange={setCompact} />
              </div>

              <div>
                <p className="font-label-numeric text-label-numeric font-semibold text-on-surface mb-2">
                  Default Chart Timeframe
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant mb-3">
                  Standard timeframe applied when opening any contract view.
                </p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={
                        "np-tab-btn px-3 py-1.5 rounded-md font-label-code text-label-code uppercase tracking-wider " +
                        (timeframe === tf
                          ? "bg-primary text-on-primary font-semibold"
                          : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high")
                      }
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-md">
                <div>
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface mb-2">
                    Currency & Numeric System
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        className="accent-primary"
                        name="currencySys"
                        type="radio"
                        checked={currency === "inr"}
                        onChange={() => setCurrency("inr")}
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">
                        Indian (Lakh/Cr) · ₹24,862.18
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        className="accent-primary"
                        name="currencySys"
                        type="radio"
                        checked={currency === "usd"}
                        onChange={() => setCurrency("usd")}
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">Global ($ / M)</span>
                    </label>
                  </div>
                </div>
                <div>
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface mb-2">
                    Default Workspace Layout
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        className="accent-primary"
                        name="workspaceLayout"
                        type="radio"
                        checked={layout === "quad"}
                        onChange={() => setLayout("quad")}
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">2×2 Quad Split</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        className="accent-primary"
                        name="workspaceLayout"
                        type="radio"
                        checked={layout === "single"}
                        onChange={() => setLayout("single")}
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">Single Focus</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
              style={{ animationDelay: ".08s" }}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Pulse Triggers & Alert Routing</h2>
                <span className="flex items-center gap-1 font-label-code text-[10px] text-primary uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {Object.values(triggers).filter(Boolean).length}/{TRIGGERS.length} Routes Active
                </span>
              </div>
              <p className="font-body-sm text-[11px] text-on-surface-variant -mt-2">
                Algorithmic conditions are dispatched through low-latency WebSockets. Notifications are pushed
                within &lt;140ms of index tick confirmation.
              </p>

              <div className="flex flex-col divide-y divide-surface-container-high">
                {TRIGGERS.map((t) => (
                  <div key={t.title} className="flex items-center justify-between py-space-sm">
                    <div className="flex items-start gap-space-sm">
                      <span className={`material-symbols-outlined text-lg mt-0.5 ${t.iconClass}`}>{t.icon}</span>
                      <div>
                        <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                          {t.title}{" "}
                          <span className={`ml-1 px-1.5 py-0.5 rounded-full font-label-code text-[9px] uppercase ${t.badgeClass}`}>
                            {t.badge}
                          </span>
                        </p>
                        <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">{t.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={triggers[t.title]}
                      onChange={(v) => setTriggers((prev) => ({ ...prev, [t.title]: v }))}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-space-lg">
            <div
              className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
              style={{ animationDelay: ".05s" }}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Brokerage Gateways</h2>
                <span className="font-label-code text-[10px] text-on-surface-variant">2 / 3 Linked</span>
              </div>

              <div className="rounded-lg border border-surface-container-high p-space-md flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                    Zerodha Kite Connect
                  </p>
                  <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Active
                  </span>
                </div>
                <p className="font-body-sm text-[11px] text-on-surface-variant">
                  Auth Token Life: <span className="text-on-surface">Valid till 3:30 AM IST</span>
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">Margin: ₹8,42,190.00</p>
              </div>

              <div className="rounded-lg border border-surface-container-high p-space-md flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                    Dhan HQ Trading API
                  </p>
                  <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Active
                  </span>
                </div>
                <p className="font-body-sm text-[11px] text-on-surface-variant">
                  Orders Route: <span className="text-on-surface">Algo Direct · 1.3ms</span>
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">Margin: ₹4,10,500.00</p>
              </div>

              <div className="rounded-lg border border-dashed border-outline-variant p-space-md flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <p className="font-label-numeric text-label-numeric font-semibold text-on-surface-variant">
                    Upstox Developer Hub
                  </p>
                  <button
                    type="button"
                    onClick={() => showToast("Upstox linking is coming soon")}
                    className="np-pressable px-2.5 py-1 rounded-md bg-primary text-on-primary font-label-code text-[10px] font-semibold uppercase hover:brightness-110 transition-all"
                  >
                    Connect
                  </button>
                </div>
                <p className="font-body-sm text-[11px] text-on-surface-variant">Not yet linked to your terminal.</p>
              </div>

              <div className="pt-1">
                <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">
                  Live API Credentials
                </p>
                <div className="flex items-center justify-between font-body-sm text-[11px] text-on-surface-variant">
                  <span>Webhook Key</span>
                  <span className="text-on-surface font-label-code">np_live_9f82…381a</span>
                </div>
                <div className="flex items-center justify-between font-body-sm text-[11px] text-on-surface-variant mt-1">
                  <span>Rate Quota</span>
                  <span className="text-on-surface font-label-code">2,480 / 10,000 req/min</span>
                </div>
              </div>

              <div className="pt-2 border-t border-surface-container-high">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
                    NSE Ticker Latency
                  </p>
                  <span className="font-label-code text-[10px] text-primary">0.9 ms</span>
                </div>
                <svg className="w-full h-8" preserveAspectRatio="none" viewBox="0 0 200 32">
                  <polyline
                    fill="none"
                    points="0,20 20,18 40,22 60,14 80,17 100,10 120,15 140,8 160,12 180,6 200,9"
                    stroke="#5ddba0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "notifications" && (
        <StubPanel
          icon="notifications"
          title="Fine-grained notification channel routing"
          body="Per-channel quiet hours and escalation rules are configured from the Pulse Triggers list on the General tab for now."
        />
      )}
      {tab === "privacy" && (
        <StubPanel
          icon="shield"
          title="Data & Privacy controls"
          body="Export or delete your terminal data from the Profile page's Danger Zone."
        />
      )}
      {tab === "accounts" && (
        <StubPanel
          icon="hub"
          title="Connected brokerage & third-party accounts"
          body="Managed from the Brokerage Gateways card on the General tab."
        />
      )}
      {tab === "hotkeys" && (
        <StubPanel
          icon="keyboard"
          title="Keyboard shortcut map"
          body="⌘K Quick search · G then D Dashboard · G then S Screener · G then W Watchlist"
        />
      )}

      <div className="mt-space-sm -mx-gutter-desktop px-gutter-desktop py-space-md bg-surface-container-lowest/60 border-t border-surface-container-high flex items-center justify-between flex-wrap gap-space-sm">
        <p className="flex items-center gap-1.5 font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          All preferences synced to local session · Last saved 3 minutes ago
        </p>
        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => showToast("Changes discarded")}
            className="np-pressable px-4 py-2 rounded-full border border-surface-container-high font-label-numeric text-label-numeric text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
          >
            Discard Changes
          </button>
          <button
            type="button"
            onClick={() => showToast("Preferences saved")}
            className="np-pressable px-4 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-label-numeric font-semibold hover:brightness-110 transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
