import { Fragment, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { STOCKS, type Stock } from "../data/stocks";
import { parseQuery, evaluateConditions, matchesAll, type ParsedCondition } from "../lib/queryParser";
import { useToast } from "../components/Toast";

const PRESETS: Array<{ label: string; query: string }> = [
  { label: "Bullish Momentum", query: "direction = bullish and confidence > 80" },
  { label: "Volume Surge", query: "volume_mult > 2" },
  { label: "Oversold (RSI)", query: "rsi < 30" },
  { label: "Overbought (RSI)", query: "rsi > 70" },
];

function ConditionChip({ condition }: { condition: ParsedCondition }) {
  if (!condition.valid) {
    return (
      <span
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error/15 text-error font-label-code text-[10px]"
        title={condition.error}
      >
        <span className="material-symbols-outlined text-[13px]">error</span>
        {condition.raw}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/15 text-primary font-label-code text-[10px]">
      <span className="material-symbols-outlined text-[13px]">check_circle</span>
      {condition.fieldLabel} {condition.operator} {condition.value}
    </span>
  );
}

function AuditRow({ stock, conditions }: { stock: Stock; conditions: ParsedCondition[] }) {
  const results = evaluateConditions(
    stock,
    conditions.filter((c) => c.valid)
  );
  if (results.length === 0) {
    return (
      <tr className="bg-surface-container/50">
        <td colSpan={8} className="px-4 py-3 font-body-sm text-[11px] text-on-surface-variant">
          No active filters — showing all stocks.
        </td>
      </tr>
    );
  }
  return (
    <tr className="bg-surface-container/50">
      <td colSpan={8} className="px-4 py-3">
        <p className="font-label-code text-[9px] text-on-surface-variant uppercase tracking-wider mb-2">
          Why {stock.ticker} {results.every((r) => r.passed) ? "matched" : "was excluded"}
        </p>
        <div className="flex flex-wrap gap-2">
          {results.map((r, i) => (
            <span
              key={i}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-label-code text-[10px] ${
                r.passed ? "bg-primary/10 text-primary" : "bg-error/10 text-error"
              }`}
            >
              <span className="material-symbols-outlined text-[12px]">{r.passed ? "check" : "close"}</span>
              {r.fieldLabel}: actual {String(r.actual)} {r.operator} {r.value}
            </span>
          ))}
        </div>
      </td>
    </tr>
  );
}

export default function Screener() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [expanded, setExpanded] = useState<string | null>(null);
  const { showToast } = useToast();

  const { conditions } = useMemo(() => parseQuery(query), [query]);
  const validCount = conditions.filter((c) => c.valid).length;
  const invalidCount = conditions.length - validCount;

  const results = useMemo(() => STOCKS.filter((s) => matchesAll(s, conditions)), [conditions]);

  function applyQuery(q: string) {
    setQuery(q);
    if (q.trim()) {
      setSearchParams({ q });
    } else {
      setSearchParams({});
    }
  }

  function copyShareLink() {
    const url = new URL(window.location.href);
    url.searchParams.set("q", query);
    navigator.clipboard
      .writeText(url.toString())
      .then(() => showToast("Share link copied — anyone who opens it sees this exact screen"))
      .catch(() => showToast("Couldn't copy to clipboard"));
  }

  return (
    <div className="max-w-6xl mx-auto pt-space-xl flex flex-col gap-space-lg">
      <div>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Screener</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
          Type a condition instead of clicking through filters one at a time — e.g.{" "}
          <code className="text-primary">rsi &lt; 30 and volume &gt; 1.5x</code>
        </p>
      </div>

      <div className="np-card-enter rounded-xl border border-surface-container-high bg-surface-container-low p-space-lg flex flex-col gap-space-md">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-primary text-lg pointer-events-none">
            auto_awesome
          </span>
          <input
            value={query}
            onChange={(e) => applyQuery(e.target.value)}
            placeholder="rsi < 30 and volume > 1.5x and direction = bullish"
            className="w-full h-11 pl-10 pr-24 bg-surface-container-lowest border border-surface-container-high rounded-lg outline-none focus:border-primary/50 font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/50"
          />
          <button
            type="button"
            onClick={copyShareLink}
            disabled={!query.trim()}
            className="absolute right-2 flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-container-high text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed font-label-code text-[10px] transition-colors"
          >
            <span className="material-symbols-outlined text-[14px]">link</span>
            Share
          </button>
        </div>

        <div className="flex flex-wrap gap-space-xs">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyQuery(p.query)}
              className="px-2.5 py-1 rounded-full border border-surface-container-high text-on-surface-variant hover:border-primary/40 hover:text-primary font-label-code text-[10px] uppercase tracking-wider transition-colors"
            >
              {p.label}
            </button>
          ))}
          {query && (
            <button
              type="button"
              onClick={() => applyQuery("")}
              className="px-2.5 py-1 rounded-full text-error/80 hover:text-error font-label-code text-[10px] uppercase tracking-wider"
            >
              Clear
            </button>
          )}
        </div>

        {conditions.length > 0 && (
          <div className="flex flex-wrap gap-space-xs pt-space-xs border-t border-surface-container-high">
            {conditions.map((c, i) => (
              <ConditionChip key={i} condition={c} />
            ))}
          </div>
        )}

        <p className="font-body-sm text-[11px] text-on-surface-variant">
          {results.length} of {STOCKS.length} stocks match
          {invalidCount > 0 && (
            <span className="text-error"> · {invalidCount} condition{invalidCount > 1 ? "s" : ""} couldn't be parsed (ignored)</span>
          )}
        </p>
      </div>

      <div className="np-card-enter rounded-xl border border-surface-container-high bg-surface-container-low overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="font-label-code text-[10px] text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
              <th className="pl-space-lg pr-3 py-3">Ticker</th>
              <th className="pr-3 py-3">Sector</th>
              <th className="pr-3 py-3">Price</th>
              <th className="pr-3 py-3">1D %</th>
              <th className="pr-3 py-3">RSI</th>
              <th className="pr-3 py-3">Vol (x)</th>
              <th className="pr-3 py-3">Confidence</th>
              <th className="pr-space-lg py-3 text-right">Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-high font-body-sm text-[12px]">
            {results.map((s) => (
              <Fragment key={s.ticker}>
                <tr className="hover:bg-surface-container transition-colors">
                  <td className="pl-space-lg pr-3 py-2.5 text-on-surface font-medium">{s.ticker}</td>
                  <td className="pr-3 py-2.5 text-on-surface-variant">{s.sector}</td>
                  <td className="pr-3 py-2.5 text-on-surface">₹{s.price.toLocaleString("en-IN")}</td>
                  <td className={`pr-3 py-2.5 ${s.change_pct >= 0 ? "text-primary" : "text-error"}`}>
                    {s.change_pct >= 0 ? "+" : ""}
                    {s.change_pct.toFixed(2)}%
                  </td>
                  <td className="pr-3 py-2.5 text-on-surface-variant">{s.rsi}</td>
                  <td className="pr-3 py-2.5 text-on-surface-variant">{s.volume_mult.toFixed(1)}x</td>
                  <td className="pr-3 py-2.5 text-on-surface-variant">{s.confidence}</td>
                  <td className="pr-space-lg py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setExpanded(expanded === s.ticker ? null : s.ticker)}
                      className="text-on-surface-variant hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {expanded === s.ticker ? "expand_less" : "expand_more"}
                      </span>
                    </button>
                  </td>
                </tr>
                {expanded === s.ticker && <AuditRow stock={s} conditions={conditions} />}
              </Fragment>
            ))}
            {results.length === 0 && (
              <tr>
                <td colSpan={8} className="px-space-lg py-6 text-center font-body-sm text-body-sm text-on-surface-variant">
                  No stocks match this query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
