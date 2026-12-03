import { useMemo, useState } from "react";
import { useToast } from "../components/Toast";
import { INVOICES, PLANS } from "../data/subscription";

type Cycle = "monthly" | "annual";

const ACCENT_CLASSES: Record<string, { border: string; check: string; price: string }> = {
  primary: { border: "border-2 border-primary", check: "text-primary", price: "text-on-surface" },
  secondary: { border: "border border-secondary/30", check: "text-secondary", price: "text-on-surface" },
  neutral: { border: "border border-surface-container-high", check: "text-primary", price: "text-on-surface" },
};

function money(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function Subscription() {
  const { showToast } = useToast();
  const [cycle, setCycle] = useState<Cycle>("annual");
  const [invoiceFilter, setInvoiceFilter] = useState<"All" | "Paid" | "Refunded">("All");

  const invoices = useMemo(
    () => (invoiceFilter === "All" ? INVOICES : INVOICES.filter((i) => i.status === invoiceFilter)),
    [invoiceFilter],
  );

  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Subscription & Billing</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Manage terminal entitlements, institutional quota limits, billing methods, and tax invoices.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-surface-container-low border border-surface-container-high p-1">
          {(["monthly", "annual"] as Cycle[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCycle(c)}
              className={
                "px-3.5 py-1.5 rounded-full font-label-numeric text-[12px] flex items-center gap-1 transition-all " +
                (cycle === c
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface")
              }
            >
              {c === "monthly" ? "Monthly" : "Annual"}
              {c === "annual" && (
                <span className="px-1.5 py-0.5 rounded-full bg-on-primary/15 text-[9px]">Save 17%</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="np-card-enter np-hover-lift rounded-xl border-2 border-primary/40 bg-gradient-to-r from-primary/10 to-transparent p-space-lg flex items-center justify-between flex-wrap gap-space-md">
        <div>
          <p className="font-label-code text-[10px] text-primary uppercase tracking-wider">
            Active Subscription · Auto-Renews Enabled
          </p>
          <p className="font-headline-sm text-headline-sm text-on-surface mt-0.5">Pro · Institutional Intelligence</p>
          <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
            Renews on 14 Nov 2026 (in 248 days) via HDFC Corporate Card ···· 6492
          </p>
        </div>
        <div className="flex items-center gap-space-lg flex-wrap">
          <div>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase">API Rate Quota</p>
            <p className="font-label-numeric text-[13px] text-on-surface">2,488 / 10,000</p>
          </div>
          <div>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase">Confluence Webhooks</p>
            <p className="font-label-numeric text-[13px] text-on-surface">19 Active</p>
          </div>
          <div>
            <p className="font-label-code text-[9px] text-on-surface-variant uppercase">WebSocket Latency</p>
            <p className="font-label-numeric text-[13px] text-primary">0.98 ms</p>
          </div>
          <button
            type="button"
            onClick={() => showToast("Opening Institutional upgrade flow")}
            className="px-3.5 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all np-pressable"
          >
            Upgrade to Institutional
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-md">
        {PLANS.map((plan, i) => {
          const accent = ACCENT_CLASSES[plan.accent];
          const price = cycle === "monthly" ? plan.monthly : plan.annual;
          return (
            <div
              key={plan.name}
              className={`np-card-enter np-hover-lift rounded-xl ${accent.border} bg-surface-container-low p-space-lg flex flex-col gap-space-sm relative ${plan.popular ? "shadow-[0_0_28px_rgba(93,219,160,0.12)]" : ""}`}
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-space-md px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-code text-[9px] uppercase tracking-wider">
                  Popular
                </span>
              )}
              <p className={`font-label-code text-[10px] uppercase tracking-wider ${plan.accent === "secondary" ? "text-secondary" : "text-on-surface-variant"}`}>
                {plan.tier}
              </p>
              <p className="font-headline-sm text-headline-sm text-on-surface">{plan.name}</p>
              <p className="font-body-sm text-[11px] text-on-surface-variant">{plan.description}</p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1">
                <span>{money(price)}</span>
                <span className="text-[12px] text-on-surface-variant">/month</span>
              </p>
              <p className="font-body-sm text-[10px] text-on-surface-variant">
                {cycle === "monthly" ? "Billed monthly" : plan.annualNote}
              </p>
              <ul className="flex flex-col gap-1.5 mt-1">
                {plan.features.map((f) => (
                  <li
                    key={f.label}
                    className={`flex items-center gap-1.5 font-body-sm text-[11px] ${f.included ? "text-on-surface" : "text-on-surface-variant/50"}`}
                  >
                    <span className={`material-symbols-outlined text-[16px] ${f.included ? accent.check : ""}`}>
                      {f.included ? "check" : "close"}
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={plan.current}
                onClick={() => !plan.current && showToast(plan.ctaLabel === "Downgrade to Free" ? "Already available on Free" : "Opening Institutional upgrade flow")}
                className={
                  plan.current
                    ? "mt-2 w-full py-2 rounded-lg bg-surface-container-high text-on-surface font-label-numeric text-[12px] font-semibold cursor-default"
                    : plan.accent === "secondary"
                      ? "mt-2 w-full py-2 rounded-lg bg-secondary text-on-secondary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all np-pressable"
                      : "mt-2 w-full py-2 rounded-lg bg-surface-container text-on-surface-variant font-label-numeric text-[12px] font-semibold hover:bg-surface-container-high transition-all np-pressable"
                }
              >
                {plan.ctaLabel}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Active Payment Methods</h2>
          <div className="flex items-center justify-between rounded-lg border border-surface-container-high p-space-md">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-primary">credit_card</span>
              <div>
                <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                  HDFC Corporate Business Card{" "}
                  <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-label-code text-[9px] uppercase">
                    Default
                  </span>
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">Ends 6492 · Expires 08/29</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => showToast("Payment method removed")}
              className="font-label-code text-[10px] text-secondary uppercase tracking-wider hover:underline"
            >
              Edit · Delete
            </button>
          </div>
          <button
            type="button"
            onClick={() => showToast("Add a new payment instrument")}
            className="w-full py-2 rounded-lg border border-dashed border-outline-variant text-on-surface-variant font-label-numeric text-[12px] hover:bg-surface-container transition-all np-pressable"
          >
            + Add Instrument
          </button>
        </div>

        <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Tax & Corporate ID</h2>
          <div className="flex items-center justify-between font-body-sm text-[11px]">
            <span className="text-on-surface-variant">Legal Trade Name</span>
            <span className="text-on-surface">Nifty Pulse Analytics LLP</span>
          </div>
          <div className="flex items-center justify-between font-body-sm text-[11px]">
            <span className="text-on-surface-variant">GST Registration</span>
            <span className="text-on-surface font-label-code">27ABCPQ9012L1ZN</span>
          </div>
          <div className="flex items-center justify-between font-body-sm text-[11px]">
            <span className="text-on-surface-variant">Place of Supply</span>
            <span className="text-on-surface">Maharashtra (27)</span>
          </div>
          <div className="flex items-center justify-between font-body-sm text-[11px]">
            <span className="text-on-surface-variant">Invoicing Currency</span>
            <span className="text-on-surface">INR</span>
          </div>
          <button
            type="button"
            onClick={() => showToast("Billing address form opened")}
            className="mt-1 w-full py-2 rounded-lg border border-surface-container-high text-on-surface font-label-numeric text-[12px] hover:bg-surface-container transition-all np-pressable"
          >
            Update GSTIN & Company Address
          </button>
        </div>
      </div>

      <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md">
        <div className="flex items-center justify-between flex-wrap gap-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Billing & Payment History</h2>
          <div className="flex items-center gap-1">
            {(["All", "Paid", "Refunded"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setInvoiceFilter(f)}
                className={
                  "px-2.5 py-1 rounded-md font-label-code text-[10px] uppercase transition-all " +
                  (invoiceFilter === f
                    ? "bg-primary text-on-primary font-semibold"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high")
                }
              >
                {f === "All"
                  ? `All (${INVOICES.length})`
                  : `${f} (${INVOICES.filter((i) => i.status === f).length})`}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th className="pb-2 pr-3">Invoice ID</th>
                <th className="pb-2 pr-3">Billing Date</th>
                <th className="pb-2 pr-3">Description</th>
                <th className="pb-2 pr-3">Payment Method</th>
                <th className="pb-2 pr-3">Amount</th>
                <th className="pb-2 pr-3">Status</th>
                <th className="pb-2">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="py-2 pr-3 font-label-code text-on-surface-variant">{inv.id}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{inv.date}</td>
                  <td className="py-2 pr-3 text-on-surface">{inv.description}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{inv.method}</td>
                  <td className="py-2 pr-3 text-on-surface">{inv.amount}</td>
                  <td className="py-2 pr-3">
                    <span
                      className={
                        "px-1.5 py-0.5 rounded-full font-label-code text-[9px] uppercase " +
                        (inv.status === "Paid" ? "bg-primary/15 text-primary" : "bg-secondary/15 text-secondary")
                      }
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-2">
                    <span
                      onClick={() => showToast("Downloading invoice PDF")}
                      className="material-symbols-outlined text-[16px] text-on-surface-variant cursor-pointer hover:text-primary"
                    >
                      download
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-body-sm text-[10px] text-on-surface-variant">
          GSTIN: 27ABCPQ9012L1ZN · Tax credits reflected in monthly GSTR-2B automatically.
        </p>
      </div>
    </div>
  );
}
