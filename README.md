<p align="center">
  <img src="public/assets/logo-wordmark.png" alt="Nifty Pulse" width="360" />
</p>

# Nifty Pulse

**A confidence-scored NSE signal terminal. Powered by a free-text screener query engine, verified against a real open-source codebase — [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi) — not just a mockup.**

[![Quick start](https://img.shields.io/badge/-Quick%20start-0a7a52?style=flat-square)](#-quick-start)
[![Stack](https://img.shields.io/badge/stack-React%2019%20%2B%20TypeScript%20%2B%20Vite-2bb67f?style=flat-square)](#%EF%B8%8F-architecture)
[![Real patch](https://img.shields.io/badge/real%20patch-penzulo%2Fvriddhi-0a7a52?style=flat-square)](#-inside-the-query-engine)
[![Status](https://img.shields.io/badge/status-prototype-5ddba0?style=flat-square)](#-honesty-scope-and-limits)
[![License](https://img.shields.io/badge/license-MIT-0a7a52?style=flat-square)](#-team-and-license)

Type a condition, not a dropdown.  ·  See exactly why a stock matched.  ·  Prove the fix against real code.

### Contents
[Nifty Pulse in 30 seconds](#-nifty-pulse-in-30-seconds) · [The problem](#-the-problem) · [What it does](#-what-nifty-pulse-does) · [See it](#-see-it) · [How it works](#-how-it-works) · [Architecture](#%EF%B8%8F-architecture) · [Inside the query engine](#-inside-the-query-engine) · [Built on vriddhi](#-built-on-vriddhi) · [Quick start](#-quick-start) · [Data reference](#-data-reference) · [Project structure](#-project-structure) · [Checks](#-checks) · [Honesty, scope and limits](#-honesty-scope-and-limits) · [Roadmap](#%EF%B8%8F-roadmap) · [Brand](#-brand) · [Team and license](#-team-and-license)

---

## ✦ Nifty Pulse in 30 seconds

Traders on NSE screeners keep hitting the same wall: dropdown filters can't express a real condition, filter state doesn't survive switching tools, and nothing tells you *why* a stock matched. Nifty Pulse exists to test one fix for that, twice — once in a full terminal UI, and once as a real patch against someone else's production codebase, so the idea has to survive contact with real types and a real build, not just its own mockup.

Nifty Pulse does not provide investment advice and is not a live trading feed.

| | |
|---|---|
| ⌨️ **Type a condition** | `delivery_pct > 60 and close > prev_close` — one line, not three dropdowns |
| 🔍 **See the audit trail** | Every matched row shows pass/fail per condition, not just a final count |
| 🔗 **Share the exact view** | Filter state lives in the URL — a scan is a link, not a lost scroll position |
| 🧩 **Real patch, real repo** | The same fix, shipped as a type-checked, build-clean diff against [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi) |
| 📈 **Real prices where it counts** | Dashboard & Watchlist prices are an actual, timestamped NSE snapshot — not placeholders |

---

## ✦ The problem

Three complaints, sourced from public trader communities (Zerodha Kite community, Screener.in community, independent trading forums) rather than invented in a brainstorm:

| Existing approach | Why it breaks | Failure mode |
|---|---|---|
| Dropdown-only filters | Can't express a compound condition like `rsi < 30 and volume > 1.5x` in one step | Expressiveness ceiling |
| Separate screener + watchlist + alerts tools | Filter state resets every time you switch tabs or tools | No continuity |
| A final filtered list, nothing else | No visibility into *why* a stock matched or got excluded | No auditability |

---

## ✦ What Nifty Pulse does

| Capability | Where | Details |
|---|---|---|
| Free-text query parser | Screener | AND-chained conditions, field aliasing (`chg`, `change`, `change_pct` all resolve to one field) |
| Per-condition audit trail | Screener | Expand any row — see pass/fail, operator, and actual value per condition, not just a count |
| URL-persisted filter state | Screener | `?q=...` — a filtered view is copy-pasteable, not a session you lose |
| Real patch against an external repo | — | The same query idea, shipped as a diff against [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi)'s real screener page |
| Real, dated price snapshot | Dashboard, Watchlist | Live NSE last-traded prices and day-change %, captured and timestamped — not fabricated numbers |
| Global command palette | Every page | Ctrl/Cmd+K, fuzzy search across all 14 pages, recently-visited first |
| Confidence-scored dashboard | Dashboard | Sector heatmap, per-stock confidence rings, timeframe confluence dots |
| Living watchlist | Watchlist | Alert rules, toggles, and a timeline — all real interactive state |

---

## ✦ See it

<table>
<tr><td width="50%">

**Dashboard** — sector heatmap and confidence-scored cards, with real NSE prices and the in-app honesty banner.

<img src="docs/screenshots/dashboard.png" alt="Nifty Pulse dashboard" width="100%" />

</td><td width="50%">

**Screener** — a typed query with the audit trail expanded, showing exactly why HCLTECH matched.

<img src="docs/screenshots/screener-query-audit.png" alt="Screener query and audit trail" width="100%" />

</td></tr>
<tr><td width="50%">

**The vriddhi patch, verified** — the real diff, a scoped type-check, and a clean build against vriddhi's own codebase.

<img src="docs/screenshots/vriddhi-patch-verified.png" alt="vriddhi patch verified in terminal" width="100%" />

</td><td width="50%">

**What's Real vs. Simulated** — stated in the running app itself, not just in this file.

<img src="docs/screenshots/execution-roadmap.png" alt="What's Real vs Simulated table" width="100%" />

</td></tr>
</table>

---

## ✦ How it works

The journey of one query, Screener page:

1. **Type** — `rsi < 30 and volume > 1.5x` goes straight into the URL's `q` param as you type
2. **Parse** — `queryParser.ts` splits it into AND-chained conditions, resolving aliases (`vol` → `volume_mult`) and coercing `1.5x`-style multiplier syntax
3. **Evaluate** — every stock in the sample set is checked against every condition, producing a pass/fail per condition, not just a boolean
4. **Render** — matching rows show a result count; expanding a row's "Audit" column reveals the full per-condition breakdown
5. **Share** — the URL already encodes the exact query, so "Share" just copies the current address

The same five steps, re-implemented against `vriddhi`'s real `CmEodRow` type instead of this app's sample `Stock` type, are the patch described below.

---

## ✦ Architecture

### Design principles

| Principle | In practice |
|---|---|
| Prove it twice | Build the idea in a fully-owned sandbox first, then port it into a codebase you don't control, with real types that can reject it |
| Expressiveness over menus | One line of text should be able to say what three dropdowns can't |
| Audit over trust | Never show "12 stocks matched" without a way to see *why*, per stock, per condition |
| State in the URL, not in memory | A filtered view that can't be copy-pasted isn't really shareable |
| Say what's real, in-app | The honesty banner and the Execution Roadmap table live in the product itself, not only in this README |

### Stack

| Layer | Technology | Role |
|---|---|---|
| UI | React 19 + TypeScript | All 14 pages, typed throughout |
| Routing | react-router-dom v7 | URL-persisted screener state; a standalone sign-in route outside the main shell |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | Design tokens ported 1:1 from the original design; self-hosted fonts, no CDN dependency at runtime |
| Build | Vite 8 | `npm run build` → static `dist/` |
| State | React `useState` + `localStorage` hooks | No backend; every interactive control is real, every persisted value is clearly labeled real or simulated (see [Honesty, scope and limits](#-honesty-scope-and-limits)) |

```
src/
├── components/
│   ├── Layout.tsx          # sidebar, header, honesty banner, command-palette shortcut
│   ├── CommandPalette.tsx  # Ctrl/Cmd+K fuzzy search over src/routes.ts
│   └── Toast.tsx           # app-wide toast context
├── data/                   # typed data arrays — see data-provenance header comment in each file
├── hooks/                  # useRecentPages, useLiveTicker
├── lib/
│   └── queryParser.ts      # the screener's query language — see "Inside the query engine"
├── pages/                  # one file per route, 14 total
└── routes.ts               # single source of truth for nav + command palette
```

---

## ✦ Inside the query engine

The parser is intentionally small — AND-only chaining, no OR or parentheses — because that scope cut is what makes it portable enough to re-implement against a different codebase's types in under 150 lines.

```ts
// src/lib/queryParser.ts
// Friendlier aliases a user might type instead of the exact field name —
// the thing the Kite forum complaint actually asked for: paste a condition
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

| | This app's engine | The vriddhi patch |
|---|---|---|
| Input type | Sample `Stock` (15 fabricated rows) | Real `CmEodRow`, vriddhi's actual data model |
| Scope | Full query UI: chips, presets, share link, audit rows | Minimal: `q` param + condition chips + audit column, grafted onto vriddhi's existing table |
| Data it runs against | Sample data, labeled as such everywhere | Whatever page of real rows vriddhi has already fetched (not the full server-side history — stated, not hidden) |
| Verified by | Manual testing in this app | `bun install`, `tsc --noEmit`, `biome lint/format`, `vite build` — all clean against vriddhi's real codebase |

---

## ✦ Built on vriddhi

[`penzulo/vriddhi`](https://github.com/penzulo/vriddhi) is a real, open-source NSE EOD data pipeline with a React + TanStack screener frontend. Its only screener page (`CmPage.tsx`) had a symbol dropdown and column sort — nothing else. No free-text filter, no audit trail.

| File | Change |
|---|---|
| `frontend/src/routes/cm.tsx` | One new optional field (`q`) on the existing Zod search schema, so the filter is URL-persisted like vriddhi's other params |
| `frontend/src/features/cm/lib/screener-query.ts` | New file: `parseQuery`, `evaluateConditions`, `matchesAll` — typed directly against `CmEodRow` |
| `frontend/src/features/cm/pages/CmPage.tsx` | A filter input, condition chips, match count, and an expandable "Audit" column per row |

3 files, 346 insertions, 16 deletions. No push access to `vriddhi` was requested — only read — so this currently ships as a reviewable diff rather than an open PR. See [Contributing](#-team-and-license) for how that becomes one.

---

## ✦ Quick start

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/Am-berneal/nifty-pulse-react.git
cd nifty-pulse-react
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build         # tsc -b && vite build → static dist/
npm run preview        # serve the production build locally
npm run lint            # oxlint
```

No CDN dependency at runtime: fonts are self-hosted (`src/index.css`) and Tailwind is compiled at build time, so it runs fully offline once installed. There's no server, no `.env`, and no API key to configure — everything here is a client-only React app.

### Suggested walkthrough
1. **Dashboard** — read the honesty banner first, then the sector heatmap and 13 confidence-scored stock cards
2. **Screener** — type `rsi < 30 and volume > 1.5x`, hit a preset chip, copy the share link, expand "Audit" on a row
3. **Ctrl/Cmd+K** anywhere — fuzzy command palette across all 14 pages, with a "recently visited" list
4. **Execution Roadmap** — the "00 · What's Real vs. Simulated" table, plus the actual product/compliance sequencing this would need past prototype stage

---

## ✦ Data reference

| Data | Status | Source |
|---|---|---|
| Dashboard & Watchlist `price` / `change` | ✅ Real, dated snapshot | Live NSE last-traded figures, captured via Google Finance on 3 Dec 2026, ~3:30 PM IST. See the header comment in `src/data/dashboard.ts` and `src/data/watchlist.ts`. |
| Sector tile `changePct` | ✅ Real, dated snapshot | Real Nifty sub-index moves (Nifty Bank, Auto, Metal, Pharma, FMCG, IT, Energy), same session |
| Confidence score, RSI, VWAP, pivots, delivery%, PCR, order-book bias | 🎨 Simulated | Computing these for real needs tick-level and order-book data this prototype doesn't ingest |
| Screener's 15-row sample set | 🎨 Simulated | Fixed fixture data so the query engine's behavior is deterministic and easy to verify |
| Live ticker / "Updated Ns ago" | 🎨 Simulated | A `setInterval` resetting a counter — no data feed underneath it |

Tata Motors Ltd demerged during 2026 into separate `TMCV` (commercial vehicles) and `TMPV` (passenger vehicles) tickers; the original `TATAMOTORS` symbol no longer trades, so figures here use `TMCV`.

---

## ✦ Project structure

```
nifty-pulse-react/
├── public/
│   ├── assets/             logo-wordmark.png
│   └── fonts/               self-hosted Inter, Plus Jakarta Sans, JetBrains Mono, Material Symbols
├── src/
│   ├── components/          Layout, CommandPalette, Toast
│   ├── data/                 typed data arrays, each with a data-provenance header comment
│   ├── hooks/                 useRecentPages, useLiveTicker
│   ├── lib/
│   │   └── queryParser.ts    the screener's query language
│   ├── pages/                 one file per route — Dashboard, Screener, Watchlist, StockDetail,
│   │                          Settings, Profile, Subscription, HelpSupport, SignIn,
│   │                          ModelMethodology, NseFeedTerms, RiskDisclosures,
│   │                          Status, ExecutionRoadmap
│   ├── routes.ts              single source of truth for nav + command palette
│   └── index.css              design tokens, font-faces, motion keyframes
└── docs/
    └── screenshots/          the images used in "See it" above
```

---

## ✦ Checks

No automated test suite yet (see [Roadmap](#%EF%B8%8F-roadmap)) — verification today is:

```bash
npx tsc --noEmit     # strict TypeScript, zero errors
npm run build         # tsc -b && vite build — production bundle
npm run lint           # oxlint
```

The `vriddhi` patch is verified the same way, scoped to the files it actually touches, against vriddhi's own toolchain (`bun install`, `tsc --noEmit`, `biome lint/format`, `vite build`) — see [Built on vriddhi](#-built-on-vriddhi) and the terminal screenshot in [See it](#-see-it).

A full click-through of Dashboard → Screener (typed query, audit expand) → Watchlist → Ctrl/Cmd+K palette → Execution Roadmap was also exercised end to end with Playwright, screenshotting every route and checking the browser console for errors.

---

## ✦ Honesty, scope and limits

By design

- 🧾 Every page that shows a number says, in-app, whether that number is real or simulated — not left for a reviewer to discover.
- 🔍 The query engine's audit trail shows per-condition pass/fail, not just a final count — nothing is a black box.
- 🔗 Filter state lives in the URL, never hidden in component memory.
- 🧩 The `vriddhi` patch is tested against vriddhi's own toolchain, not just "it compiles in isolation."

Honest limits

- This is a client-only UI prototype: no backend, no auth, nothing persisted server-side.
- The Screener's 15-row dataset is a fixture, not a live NSE feed — the query *engine* is real, what it evaluates isn't (yet).
- Confidence scores, RSI, VWAP, pivots, delivery%, and PCR are simulated model output — this prototype has no tick-level or order-book feed to compute them for real.
- The vriddhi patch filters only the already-fetched page of rows, not the full server-side history — a stated scope cut, not a hidden one.
- No push access to `vriddhi` was requested, so the patch ships as a reviewable diff, not yet an open pull request.

See the in-app **Execution Roadmap** (`/execution-roadmap`) for the full "What's Real vs. Simulated" table plus the product/compliance sequencing (SEBI classification, a real data feed, compliance review) this would need before it's more than a prototype.

---

## ✦ Roadmap

- [x] Query parser with field aliasing and a per-condition audit trail
- [x] URL-persisted, shareable filter state
- [x] Global command palette across all 14 pages
- [x] Patch the same idea into a real external screener (`vriddhi`)
- [x] Replace Dashboard/Watchlist sample prices with a real, dated NSE snapshot
- [ ] Open a tracked PR against `vriddhi` upstream (blocked on GitHub push access)
- [ ] Wire one real, licensed, *live* NSE data feed into the screener — smallest surface area, biggest trust payoff
- [ ] An automated test suite (query parser edge cases first)
- [ ] SEBI Research Analyst / Investment Adviser classification review before any real distribution
- [ ] Per-ticker real routing on Stock Detail (currently illustrative data)

Full sequencing and reasoning: `/execution-roadmap` in the running app.

---

## ✦ Brand

The wordmark pairs a pulse-line mark with the Nifty Pulse name — a signal, not a stock chart screenshot.

| Sentiment | Color | Meaning |
|---|---|---|
| Bullish | `#2bb67f` (primary green) | Real or simulated upward signal |
| Bearish | `#d64545` (secondary red) | Real or simulated downward signal |
| Neutral | surface grey | Inside the no-signal band |
| Honesty banner | `#5ddba0` accent | Anything flagged as real vs. simulated |

Fonts: self-hosted **Inter** (UI text), **Plus Jakarta Sans** (headlines), **JetBrains Mono** (code, tickers), **Material Symbols Outlined** (icons) — bundled, not CDN-loaded, so the app works fully offline once installed.

Files: `public/assets/logo-wordmark.png`.

---

## ✦ Team and license

Built by [Am-berneal](https://github.com/Am-berneal).

The most useful contribution right now isn't to this repo — it's turning the `vriddhi` patch into a real, open pull request:

1. Fork [`penzulo/vriddhi`](https://github.com/penzulo/vriddhi)
2. Apply the patch (3 files: `routes/cm.tsx`, `features/cm/pages/CmPage.tsx`, new `features/cm/lib/screener-query.ts`)
3. Push a branch, open a PR against upstream, link it back here

Issues and PRs against this repo itself are welcome too — replacing the Screener's sample-data fixture with a real, live NSE feed is the single highest-value next step (see [Roadmap](#%EF%B8%8F-roadmap)).

Nifty Pulse application code is released under the **MIT License**.

---

<p align="center"><sub>A UI prototype and a verified external patch, kept visibly separate on purpose. Not financial advice.</sub></p>
