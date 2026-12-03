<p align="center">
  <img src="public/assets/logo-wordmark.png" alt="Nifty Pulse" width="360" />
</p>

# 📈 Nifty Pulse

**A confidence-scored NSE signal terminal, built to test one idea end-to-end: that screeners fail traders not on data, but on expressiveness — and to prove the fix against a real codebase, not just a mockup.**

[![Status](https://img.shields.io/badge/status-prototype-5ddba0?style=flat-square)](#-whats-real-vs-simulated)
[![Stack](https://img.shields.io/badge/stack-React%2019%20%2B%20TypeScript%20%2B%20Vite-2bb67f?style=flat-square)](#-tech-stack)
[![Real Patch](https://img.shields.io/badge/real%20patch-penzulo%2Fvriddhi-0a7a52?style=flat-square)](#-the-real-artifact-a-patch-against-vriddhi)
[![License](https://img.shields.io/badge/license-MIT-0a7a52?style=flat-square)](#-license)

Nifty Pulse is two things, deliberately kept visible as two things instead of blurred into one pitch:

1. **A full-fidelity React terminal** — dashboard, screener, watchlist, stock detail, and eight supporting pages — built to find out whether a free-text query language actually fixes the screener complaints traders post in public.
2. **A small, surgical patch against a real open-source screener** ([`penzulo/vriddhi`](https://github.com/penzulo/vriddhi)) that ships the idea where it would actually have to survive contact with a real codebase, real types, and a real build.

If you only read one section below, read [What's Real vs. Simulated](#-whats-real-vs-simulated).

---

## Why

Three NSE screener complaints, sourced from public forums (Zerodha Kite community, Screener.in community, independent trading forums) rather than invented in a brainstorm:

| Complaint | What traders actually said | What this project does about it |
|---|---|---|
| **No expressive filter** | Existing screeners offer dropdown filters only — no way to type `delivery_pct > 60 and close > prev_close` as one condition | A small AND-chained query parser (`src/lib/queryParser.ts`) with field aliasing, so `chg`, `change`, and `change_pct` all resolve to the same field |
| **Fragmented across tools** | Traders stitch together 2–3 separate tools and lose the filter state between them | Query state lives in the URL (`?q=...`) — a filtered view is a link you can paste, not a scroll position you lose |
| **No way to verify scan coverage** | No visibility into *why* a stock matched or got excluded | A per-condition audit trail: pass/fail, actual value, operator — not just a final filtered count |

Each of these was built twice: once in this app's own Screener page to prove the idea works, and once as a minimal diff against a real screener's real code — see below.

---

## 🔍 What's Real vs. Simulated

Stated here, not left for a reviewer to find — and shown on every page of the running app itself (`src/components/Layout.tsx`), not just in this file.

| Piece | Status | What that actually means |
|---|---|---|
| Query-box filter patch on [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi) | ✅ **Real & verified** | Built against the real `CmEodRow` types in a real FastAPI + TanStack Router/Query codebase. `tsc --noEmit` and `vite build` both clean against it. Filters only the already-fetched page of rows, not the full server-side history — that scope cut is stated, not hidden. |
| Screener query parser (this app) | ✅ **Real code, sample data** | The parser, condition evaluator, and audit trail are genuinely functional — run any query and it really evaluates it against real logic. It's evaluating 15 fabricated rows, not a live NSE feed. |
| Dashboard & Watchlist prices / day-change % | ✅ **Real, dated snapshot** | `price` and `change` for every stock card and watchlist row are real NSE last-traded figures, captured live on **3 Dec 2026, ~3:30 PM IST** via Google Finance. A snapshot, not a live feed — it won't move after that timestamp. See the data-provenance comments at the top of `src/data/dashboard.ts` and `src/data/watchlist.ts`. |
| Signal-engine fields on those same cards (confidence score, RSI, VWAP, pivots, delivery%, PCR, order-book bias) | 🎨 **Simulated** | Computing these for real needs tick-level and order-book data this prototype doesn't ingest. Kept clearly separate from the real price/change fields above rather than blended in. |
| Stock Detail, Settings, Profile, Subscription, etc. | 🎨 **UI prototype** | Real interactive React — toggles, forms, tabs, accordions all carry working `useState`, nothing is a dead button — over fabricated prices, confidence scores, and incident history. No backend, no auth, nothing persisted server-side. |
| Live ticker / "Updated Ns ago" | 🎨 **Simulated** | A `setInterval` resetting a counter. There is no data feed underneath it. |

---

## 🧩 The real artifact: a patch against vriddhi

[`penzulo/vriddhi`](https://github.com/penzulo/vriddhi) is a real, open-source NSE EOD data pipeline with a React + TanStack screener frontend. Its only screener page (`CmPage.tsx`) has a symbol dropdown and column sort — nothing else. No free-text filter, no audit trail. That gap is exactly complaint #1 above, in a codebase that isn't ours.

The patch (3 files, ~140 lines):

```diff
// routes/cm.tsx — one new field on the existing Zod search schema
  export const cmSearchSchema = z.object({
    page: z.number().catch(1),
    size: z.number().catch(50),
    symbol: z.string().optional(),
    sort: z.string().optional(),
    desc: z.boolean().catch(false),
+   q: z.string().optional(), // free-text filter, URL-persisted like the rest
  });
```

```ts
// features/cm/lib/screener-query.ts — new file, typed against the real CmEodRow
export function matchesAll(row: CmEodRow, conditions: ParsedCondition[]): boolean {
  const valid = conditions.filter((c) => c.valid);
  if (valid.length === 0) return true;
  return evaluateConditions(row, valid).every((c) => c.passed);
}
```

Verified against the real repo, not assumed: `bun install`, `tsc --noEmit` (no new errors), `biome lint/format` (clean), full `vite build` (succeeds, new chunk bundles fine).

No push access to `vriddhi` was requested — only read — so this currently ships as a reviewable patch rather than an open PR. See [Contributing](#-contributing) for how that gets turned into one.

---

## 🚀 Try it

```bash
git clone <your-repo-url> nifty-pulse
cd nifty-pulse
npm install
npm run dev          # http://localhost:5173
```

No CDN dependency at runtime — unlike the static HTML version this was rebuilt from, fonts are self-hosted (`src/index.css`) and Tailwind is compiled at build time, so it runs fully offline once installed.

### Suggested walkthrough
1. **Dashboard** — read the honesty banner first, then the sector heatmap and 13 confidence-scored stock cards
2. **Screener** — type `rsi < 30 and volume > 1.5x`, hit a preset chip, copy the share link, expand "Why" on a row for the audit trail
3. **⌘K / Ctrl+K** anywhere — fuzzy command palette across all 14 pages, with a "recently visited" list
4. **Execution Roadmap** — the "00 · What's Real vs. Simulated" table, plus the actual product/compliance sequencing this would need past prototype stage

---

## ⚙️ How it works

The query parser is intentionally small — AND-only chaining, no OR/parentheses — because the scope cut is what makes it portable enough to re-implement against a different codebase's types in under 150 lines:

```ts
// src/lib/queryParser.ts
// Friendlier aliases a user might type instead of the exact field name —
// this is the thing the Kite forum complaint asked for: paste a condition
// in your own words instead of hunting through dropdowns for the right filter.
const FIELD_ALIASES: Record<string, FieldKey> = {
  price: "price",
  change: "change_pct", chg: "change_pct", "%chg": "change_pct",
  rsi: "rsi",
  volume: "volume_mult", vol: "volume_mult",
  confidence: "confidence", conf: "confidence", score: "confidence",
  sector: "sector",
  direction: "direction", signal: "direction", trend: "direction",
};

export function evaluateConditions(stock: Stock, conditions: ParsedCondition[]) {
  // per-condition pass/fail with the actual value — this is the audit trail,
  // not just a final filtered count
}
```

Everything else is deliberately conventional: route state in URL search params, shared UI primitives per page, `localStorage`-backed hooks wrapped in `try/catch` for private-browsing safety, and one source of truth for navigation (`src/routes.ts`) consumed by both the sidebar and the command palette so they can't drift out of sync.

---

## ✨ Features

| Feature | Runs on | Status |
|---|---|---|
| Free-text screener query parser with field aliasing | Client | ✅ Real |
| Per-condition audit trail ("why did this match/get excluded") | Client | ✅ Real |
| Shareable, URL-persisted filter state | Client | ✅ Real |
| Global ⌘K / Ctrl+K command palette, fuzzy search | Client | ✅ Real |
| Recently-visited pages (`localStorage`, try/catch-guarded) | Client | ✅ Real |
| Patch adding the same filter idea to a real external screener | — | ✅ Real, see [above](#-the-real-artifact-a-patch-against-vriddhi) |
| Dashboard: sector heatmap, confidence rings, sparklines, timeframe confluence | Client | 🎨 Sample data |
| Watchlist: alert rules, living timeline, toggles | Client | 🎨 Sample data |
| Stock Detail: candlestick chart, order-book pressure, quant confluence panel | Client | 🎨 Sample data |
| Settings: theme/accent picker, alert routing, brokerage gateway cards | Client | 🎨 Local state only, nothing persisted |
| Self-hosted fonts, no Google Fonts CDN dependency at runtime | Build time | ✅ Real |
| Live ticker ("Updated Ns ago") | Client | 🎨 Simulated interval |

---

## 🏗️ Architecture

| Layer | Technology | Role |
|---|---|---|
| UI | React 19 + TypeScript | All 14 pages, typed throughout |
| Routing | react-router-dom v7 | URL-persisted screener state, standalone sign-in route outside the main shell |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | Design tokens ported 1:1 from the original design, self-hosted fonts |
| Build | Vite 8 | `npm run build` → static `dist/` |
| State | React `useState` + `localStorage` hooks | No backend; every interactive control is real, every persisted value is sample data |

```
src/
├── components/
│   ├── Layout.tsx          # sidebar, header, honesty banner, command-palette shortcut
│   ├── CommandPalette.tsx  # ⌘K fuzzy search over src/routes.ts
│   └── Toast.tsx           # app-wide toast context
├── data/                   # typed sample-data arrays consumed by .map() in each page
├── hooks/                  # useRecentPages, useLiveTicker
├── lib/
│   └── queryParser.ts      # the screener's query language — see "How it works"
├── pages/                  # one file per route, 14 total
└── routes.ts               # single source of truth for nav + command palette
```

---

## 📚 Documentation

| Doc | What's inside |
|---|---|
| In-app: **Execution Roadmap** (`/execution-roadmap`) | The "What's Real vs. Simulated" table, plus the actual regulatory/product sequencing (SEBI classification, real data feed integration, compliance review) this would need before it's more than a prototype |
| `src/lib/queryParser.ts` | The query language: grammar, field aliases, condition evaluation |
| The vriddhi patch | 3-file diff against `penzulo/vriddhi`'s `CmPage.tsx` / `cm.tsx` route / new `screener-query.ts` — see [above](#-the-real-artifact-a-patch-against-vriddhi) |

---

## 🗺️ Roadmap

- [x] Query parser with field aliasing and audit trail
- [x] URL-persisted, shareable filter state
- [x] Global command palette across all pages
- [x] Patch the same idea into a real external screener (`vriddhi`)
- [ ] Open a tracked PR against `vriddhi` upstream (blocked on GitHub push access — see [Contributing](#-contributing))
- [ ] Wire one real, licensed NSE data feed into the screener only — smallest surface area, biggest trust payoff
- [ ] SEBI Research Analyst / Investment Adviser classification review before any real distribution
- [ ] Per-ticker real routing on Stock Detail (currently illustrative data)

Full sequencing and reasoning: `/execution-roadmap` in the running app.

---

## 🛠️ Tech Stack

- **React 19 + TypeScript** — every page, typed
- **react-router-dom v7** — routing, URL state
- **Tailwind CSS v4** via `@tailwindcss/vite` — design tokens ported from the original Material-inspired system
- **Vite 8** — dev server and production build
- Self-hosted **Inter**, **Plus Jakarta Sans**, **JetBrains Mono**, **Material Symbols Outlined** — no Google Fonts CDN dependency at runtime

---

## 🤝 Contributing

The most useful contribution right now isn't to this repo — it's turning the `vriddhi` patch into a real, open pull request:

1. Fork [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi)
2. Apply the patch (3 files: `routes/cm.tsx`, `features/cm/pages/CmPage.tsx`, new `features/cm/lib/screener-query.ts`)
3. Push a branch, open a PR against upstream, link it back here

Issues and PRs against this repo itself are welcome too — in particular, replacing any of the sample-data pages with a real data source is the single highest-value next step (see [Roadmap](#-roadmap)).

---

## 📄 License

MIT — free to use, modify, and build on.

---

<p align="center"><sub>A UI prototype and a verified external patch, kept visibly separate on purpose. Not financial advice.</sub></p>
