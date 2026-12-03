import { useState } from "react";
import { useToast } from "../components/Toast";

const PERSONAS = ["Intraday Scalper", "Swing & Positional", "Options Greeks", "Momentum"];

const RISK_LABELS: Record<number, string> = {
  1: "Conservative (Lvl 1)",
  2: "Balanced (Lvl 2)",
  3: "Moderate (Lvl 3)",
  4: "Moderate-Aggressive (Lvl 4)",
  5: "Unhedged (Lvl 5)",
};


export default function Profile() {
  const { showToast } = useToast();
  const [persona, setPersona] = useState(PERSONAS[0]);
  const [risk, setRisk] = useState(4);

  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Trader Profile</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
          Manage trading identity, execution credentials, risk profile parameters, and account data
          portability across NSE direct feeds.
        </p>
      </div>

      <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex items-center gap-space-lg flex-wrap">
        <div
          aria-label="Aarav Mehta"
          className="w-16 h-16 rounded-full border-2 border-primary/40 bg-surface-container-high flex items-center justify-center font-headline-sm text-headline-sm font-bold text-primary shrink-0"
        >
          AM
        </div>
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-headline-sm text-headline-sm text-on-surface">Aarav Mehta</p>
            <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase tracking-wider">
              Institutional Trader
            </span>
          </div>
          <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">
            aarav.mehta@pulsecapital.ai · Member since October 2022
          </p>
          <p className="font-label-code text-[10px] text-on-surface-variant mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            KYC Verified · Tier-1 Colocation Access (1.3ms)
          </p>
        </div>
        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => showToast("Trader ID copied to clipboard")}
            className="np-pressable px-3 py-1.5 rounded-full border border-surface-container-high font-label-numeric text-[12px] text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
          >
            Copy Trader ID
          </button>
          <button
            type="button"
            onClick={() => showToast("Profile editing is coming soon")}
            className="np-pressable px-3 py-1.5 rounded-full bg-primary text-on-primary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all"
          >
            Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-md" style={{ animationDelay: ".03s" }}>
          <p className="font-label-code text-label-code uppercase text-on-surface-variant">Watchlist Size</p>
          <p className="font-headline-md text-headline-md text-on-surface mt-1">
            21 <span className="text-primary text-[12px] font-semibold">+3 this week</span>
          </p>
          <p className="font-body-sm text-[10px] text-on-surface-variant mt-0.5">Contracts tracked actively</p>
        </div>
        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-md" style={{ animationDelay: ".06s" }}>
          <p className="font-label-code text-label-code uppercase text-on-surface-variant">Alerts Active</p>
          <p className="font-headline-md text-headline-md text-on-surface mt-1">19</p>
          <p className="font-body-sm text-[10px] text-on-surface-variant mt-0.5">14 price triggers · 5 confluence</p>
        </div>
        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-md" style={{ animationDelay: ".09s" }}>
          <p className="font-label-code text-label-code uppercase text-on-surface-variant">Avg Confidence</p>
          <p className="font-headline-md text-headline-md text-primary mt-1">87%</p>
          <div className="h-1 rounded-full bg-surface-container-high mt-1.5 overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: "87%" }} />
          </div>
        </div>
        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-md" style={{ animationDelay: ".12s" }}>
          <p className="font-label-code text-label-code uppercase text-on-surface-variant">Member Tier</p>
          <p className="font-headline-md text-headline-md text-on-surface mt-1">
            PRO <span className="text-[12px] text-primary font-semibold">VIP</span>
          </p>
          <p className="font-body-sm text-[10px] text-on-surface-variant mt-0.5">Renews Nov 2027</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
        <div
          className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
          style={{ animationDelay: ".05s" }}
        >
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Personal & Contact Details</h2>

          <label className="flex flex-col gap-1">
            <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
              Full Legal Name
            </span>
            <input
              className="w-full h-10 px-3 bg-surface-container border border-surface-container-high rounded-lg font-body-sm text-body-sm text-on-surface focus:border-primary outline-none transition-colors"
              type="text"
              defaultValue="Aarav Mehta"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
              Corporate Email <span className="text-primary normal-case">Verified</span>
            </span>
            <input
              className="w-full h-10 px-3 bg-surface-container border border-surface-container-high rounded-lg font-body-sm text-body-sm text-on-surface focus:border-primary outline-none transition-colors"
              type="email"
              defaultValue="aarav.mehta@pulsecapital.ai"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
              Phone (2FA SMS Gateway)
            </span>
            <input
              className="w-full h-10 px-3 bg-surface-container border border-surface-container-high rounded-lg font-body-sm text-body-sm text-on-surface focus:border-primary outline-none transition-colors"
              type="tel"
              defaultValue="+91 98281 44828"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
              Exchange Alignment Timezone
            </span>
            <input
              className="w-full h-10 px-3 bg-surface-container border border-surface-container-high rounded-lg font-body-sm text-body-sm text-on-surface focus:border-primary outline-none transition-colors"
              readOnly
              type="text"
              defaultValue="IST (UTC+5:30) · Mumbai"
            />
          </label>
        </div>

        <div
          className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md"
          style={{ animationDelay: ".08s" }}
        >
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Trading Persona & Risk Parameters</h2>

          <div>
            <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider mb-1.5">
              Primary Execution Archetype
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {PERSONAS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPersona(p)}
                  className={
                    "np-tab-btn px-2.5 py-2 rounded-lg font-label-numeric text-[11px] text-left transition-colors " +
                    (persona === p
                      ? "bg-primary text-on-primary font-semibold"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high")
                  }
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
                Risk Appetite Matrix
              </p>
              <span className="font-label-code text-[10px] text-primary">{RISK_LABELS[risk]}</span>
            </div>
            <input
              className="w-full accent-primary"
              max={5}
              min={1}
              step={1}
              type="range"
              value={risk}
              onChange={(e) => setRisk(Number(e.target.value))}
            />
            <div className="flex justify-between font-label-code text-[9px] text-on-surface-variant uppercase mt-0.5">
              <span>Conservative</span>
              <span>Unhedged</span>
            </div>
          </div>

          <div className="rounded-lg border border-secondary/30 bg-secondary/5 p-space-md">
            <p className="font-label-numeric text-[11px] font-semibold text-secondary">Guardrail</p>
            <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
              Max 3.5% intraday portfolio drawdown cap with automatic order freeze.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
                Default Margin Utilization Target
              </p>
              <span className="font-label-code text-[10px] text-on-surface">65%</span>
            </div>
            <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: "65%" }} />
            </div>
            <p className="font-body-sm text-[10px] text-on-surface-variant mt-1">
              Maintains 35% cash buffer against overnight intraday volatility spikes.
            </p>
          </div>
        </div>
      </div>

      <div
        className="np-card-enter rounded-xl border border-error/30 bg-error/[0.06] p-space-lg flex flex-col gap-space-md"
        style={{ animationDelay: ".1s" }}
      >
        <p className="flex items-center gap-1.5 font-headline-sm text-headline-sm text-error">
          <span className="material-symbols-outlined">warning</span>
          Security & Account Termination (Danger Zone)
        </p>
        <p className="font-body-sm text-[11px] text-on-surface-variant">
          Critical account actions affecting historical order logs and active brokerage webhooks.
        </p>
        <div className="flex flex-wrap gap-space-sm">
          <button
            type="button"
            onClick={() => showToast("Exporting full trading archive…")}
            className="np-pressable px-3.5 py-2 rounded-lg border border-surface-container-high font-label-numeric text-[12px] text-on-surface hover:bg-surface-container transition-all"
          >
            Export Full Archive
          </button>
          <button
            type="button"
            onClick={() => showToast("Account deactivation requires a confirmation email")}
            className="np-pressable px-3.5 py-2 rounded-lg border border-secondary/40 font-label-numeric text-[12px] text-secondary hover:bg-secondary/10 transition-all"
          >
            Deactivate Account
          </button>
          <button
            type="button"
            onClick={() => showToast("Account deletion requires identity re-verification")}
            className="np-pressable px-3.5 py-2 rounded-lg bg-error/15 border border-error/40 font-label-numeric text-[12px] text-error hover:bg-error/25 transition-all"
          >
            Delete Account
          </button>
        </div>
      </div>

      <div className="mt-space-sm -mx-gutter-desktop px-gutter-desktop py-space-md bg-surface-container-lowest/60 border-t border-surface-container-high flex items-center justify-between flex-wrap gap-space-sm">
        <p className="flex items-center gap-1.5 font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Profile status: Synchronized with Cloud Node (Mumbai Cluster-01) · Last updated 4 hours ago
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
            onClick={() => showToast("Profile updated")}
            className="np-pressable px-4 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-label-numeric font-semibold hover:brightness-110 transition-all"
          >
            Save Profile Updates
          </button>
        </div>
      </div>
    </div>
  );
}
