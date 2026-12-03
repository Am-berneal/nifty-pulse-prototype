import { type ReactNode, useState } from "react";
import { useToast } from "../components/Toast";
import { KNOWLEDGE_DOMAINS, POPULAR_SEARCHES } from "../data/helpSupport";

type Faq = { icon?: string; question: string; answer: ReactNode };

const FAQS: Faq[] = [
  {
    icon: "bolt",
    question: "How do I connect my Zerodha Kite, Dhan, or Upstox account?",
    answer: (
      <>
        <p>
          To initiate direct automated execution and order ingestion, proceed to{" "}
          <span className="text-primary">Settings → Broker Connections</span>:
        </p>
        <p className="mt-1">
          1. Select your broker from the supported integration roster (Zerodha Kite, DhanHQ, Upstox Pro API v2).
        </p>
        <p>2. Input your API Key and Secret generated from your broker's developer dashboard.</p>
        <p>
          3. Authenticate via daily OAuth TOTP tokens. For uninterrupted morning trading, our daily demo auto-prompts
          your session authentication at 08:45 AM IST.
        </p>
        <p className="mt-1 font-label-code text-[10px] text-primary">
          Token Expiry: Daily at 06:00 AM IST (Mandated by SEBI broker circular) · Heartbeat Ping: Nominal (33ms)
        </p>
      </>
    ),
  },
  {
    question: "What calculation logic powers the Confluence Momentum score?",
    answer:
      "The score weights alignment across a 15-minute and daily RSI(5) band, VWAP positioning, and 20/50 EMA slope, then normalizes the composite into a 0–100 confidence output. See the full breakdown on the Model Methodology page.",
  },
  {
    question: "How fast are the tick-by-tick webhook dispatches?",
    answer:
      "Pro and Institutional tiers dispatch confluence and breakout webhooks within <140ms of index tick confirmation. Free tier alerts are email-only and may lag by several minutes.",
  },
  {
    question: "Can I claim 18% GST input tax credit on corporate subscriptions?",
    answer:
      "Yes — invoices are issued with your registered GSTIN and are reflected automatically in your monthly GSTR-2B. Update your corporate tax details from the Subscription & Billing page.",
  },
  {
    question: "How do I upgrade or downgrade between Pro and Institutional tiers?",
    answer:
      "Changes can be made anytime from Subscription & Billing. Upgrades apply instantly with a prorated charge; downgrades take effect at the next renewal date to avoid mid-cycle feature loss.",
  },
  {
    question: "What happens if a broker connection disconnects during market hours?",
    answer:
      "Nifty Pulse surfaces a live data-feed status chip in the header and logs every incident — including duration and root cause — on the System Status page, so you're never left guessing whether a price on screen is stale.",
  },
];

export default function HelpSupport() {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-5xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div className="flex items-center justify-between flex-wrap gap-space-sm">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Help & Support</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Institutional knowledge base, algorithmic confluence guides, low-latency API documentation, and 24/7 desk
            engineering support.
          </p>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 font-label-code text-[10px] text-primary uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Desk Quants Online · 14 Engineers Active
        </span>
      </div>

      <div className="np-card-enter rounded-xl border border-surface-container-high bg-gradient-to-br from-surface-container-low to-surface-container p-space-xl flex flex-col items-center gap-space-md text-center">
        <p className="font-label-code text-[10px] text-primary uppercase tracking-wider">Instant Knowledge Retrieval</p>
        <h2 className="font-headline-md text-headline-md text-on-surface">Search Documentation, FIX Specs & Diagnostics</h2>
        <div className="relative w-full max-w-lg">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-primary">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-11 pr-16 bg-surface-container-lowest border border-surface-container-high rounded-full font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary outline-none transition-colors"
            placeholder="Search help articles, broker webhook setup, FIX protocols, indicators…"
            type="text"
          />
          <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-surface-container-highest border border-outline-variant rounded font-label-code text-label-code text-on-surface-variant">
            ⌘K
          </kbd>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap justify-center font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
          <span className="text-on-surface-variant/70">Popular:</span>
          {POPULAR_SEARCHES.map((q, i) => (
            <span key={q} className="flex items-center gap-1.5">
              <button type="button" onClick={() => setSearch(q)} className="hover:text-primary transition-colors">
                {q}
              </button>
              {i < POPULAR_SEARCHES.length - 1 && <span>·</span>}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Knowledge Architecture</h2>
          <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
            6 Archive Domains
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {KNOWLEDGE_DOMAINS.map((d, i) => (
            <div
              key={d.title}
              onClick={() => showToast(d.toast)}
              className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-md flex flex-col gap-1.5 cursor-pointer"
              style={{ animationDelay: `${0.02 + i * 0.03}s` }}
            >
              <span className="material-symbols-outlined text-primary text-2xl">{d.icon}</span>
              <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
                {d.title} <span className="float-right font-label-code text-[9px] text-on-surface-variant">{d.count}</span>
              </p>
              <p className="font-body-sm text-[11px] text-on-surface-variant">{d.description}</p>
              <span className="font-label-code text-[10px] text-primary uppercase mt-1">{d.cta}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Frequently Asked Questions</h2>
          <span className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
            Curated by Desk Operators
          </span>
        </div>
        <div className="flex flex-col gap-space-sm">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={faq.question}
                className={`faq-item rounded-xl border bg-surface-container-low overflow-hidden ${isOpen ? "border-primary/30" : "border-surface-container-high"}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="faq-trigger w-full flex items-center justify-between gap-space-md p-space-md text-left"
                >
                  <span className="flex items-center gap-2 font-label-numeric text-label-numeric font-semibold text-on-surface">
                    {faq.icon && <span className="material-symbols-outlined text-primary text-lg">{faq.icon}</span>}
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined np-accordion-chevron text-on-surface-variant ${isOpen ? "open" : ""}`}
                  >
                    expand_more
                  </span>
                </button>
                <div
                  className={`np-accordion-panel ${isOpen ? "open" : ""}`}
                  style={{ maxHeight: isOpen ? "500px" : "0px" }}
                >
                  <div className="px-space-md pb-space-md font-body-sm text-body-sm text-on-surface-variant">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="np-card-enter np-hover-lift rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex items-center justify-between flex-wrap gap-space-md">
        <div className="flex items-center gap-space-sm">
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-primary/15">
            <span className="material-symbols-outlined text-primary">support_agent</span>
          </span>
          <div>
            <p className="font-label-numeric text-label-numeric font-semibold text-on-surface">
              Still need help from our desk?
            </p>
            <p className="font-body-sm text-[11px] text-on-surface-variant">
              Our desk quants and systems infrastructure engineers are available live during NSE trading hours
              (09:00 – 15:30 IST) and 24/7 for critical execution queries.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-space-sm shrink-0">
          <button
            type="button"
            onClick={() => showToast("Connecting you to desk support (avg. 2m wait)")}
            className="px-3.5 py-2 rounded-full bg-primary text-on-primary font-label-numeric text-[12px] font-semibold hover:brightness-110 transition-all np-pressable"
          >
            Chat with Desk Support
          </button>
          <button
            type="button"
            onClick={() => showToast("Opening email composer")}
            className="px-3.5 py-2 rounded-full border border-surface-container-high font-label-numeric text-[12px] text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all np-pressable"
          >
            Email Us
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-space-md font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          All Systems Operational
        </span>
        <span>WebSocket Latency: 0.98ms</span>
        <span>NSE Feed: 100% Uptime</span>
      </div>
    </div>
  );
}
