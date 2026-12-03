import type { Stock } from "../data/stocks";

export type Operator = ">" | "<" | ">=" | "<=" | "=" | "!=";

export type FieldKey = "price" | "change_pct" | "rsi" | "volume_mult" | "confidence" | "sector" | "direction";

export type ParsedCondition = {
  raw: string;
  valid: boolean;
  error?: string;
  field?: FieldKey;
  fieldLabel?: string;
  operator?: Operator;
  value?: string | number;
};

export type ParseResult = {
  conditions: ParsedCondition[];
};

// Friendlier aliases a user might type instead of the exact field name —
// this is the thing the Kite forum complaint asked for: paste a condition
// in your own words instead of hunting through dropdowns for the right filter.
const FIELD_ALIASES: Record<string, FieldKey> = {
  price: "price",
  change: "change_pct",
  change_pct: "change_pct",
  chg: "change_pct",
  "%chg": "change_pct",
  rsi: "rsi",
  volume: "volume_mult",
  volume_mult: "volume_mult",
  vol: "volume_mult",
  confidence: "confidence",
  conf: "confidence",
  score: "confidence",
  sector: "sector",
  direction: "direction",
  signal: "direction",
  trend: "direction",
};

const FIELD_LABELS: Record<FieldKey, string> = {
  price: "Price",
  change_pct: "1D Change %",
  rsi: "RSI",
  volume_mult: "Volume (x avg)",
  confidence: "Confidence",
  sector: "Sector",
  direction: "Direction",
};

const STRING_FIELDS = new Set<FieldKey>(["sector", "direction"]);

const CONDITION_RE = /^\s*([a-zA-Z_%]+)\s*(>=|<=|!=|==|=|>|<)\s*([^\s].*?)\s*$/;

function normalizeValue(raw: string): string {
  // Accept "1.5x" / "1.5x avg" as shorthand for a bare multiple, and strip "%".
  return raw
    .trim()
    .replace(/x\s*avg$/i, "")
    .replace(/x$/i, "")
    .replace(/%$/, "")
    .trim();
}

/** Splits "a > 1 and b < 2 and c = bullish" into its individual clauses. */
function splitClauses(query: string): string[] {
  return query
    .split(/\s+and\s+/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseQuery(query: string): ParseResult {
  if (!query.trim()) return { conditions: [] };

  const clauses = splitClauses(query);
  const conditions: ParsedCondition[] = clauses.map((raw) => {
    const match = raw.match(CONDITION_RE);
    if (!match) {
      return { raw, valid: false, error: "Couldn't parse — expected `field operator value`" };
    }
    const [, rawField, rawOp, rawValue] = match;
    const field = FIELD_ALIASES[rawField.trim().toLowerCase()];
    if (!field) {
      return { raw, valid: false, error: `Unknown field "${rawField.trim()}"` };
    }
    const operator = (rawOp === "==" ? "=" : rawOp) as Operator;

    if (STRING_FIELDS.has(field)) {
      if (operator !== "=" && operator !== "!=") {
        return { raw, valid: false, error: `"${FIELD_LABELS[field]}" only supports = or !=` };
      }
      return {
        raw,
        valid: true,
        field,
        fieldLabel: FIELD_LABELS[field],
        operator,
        value: normalizeValue(rawValue).toLowerCase(),
      };
    }

    const numeric = Number(normalizeValue(rawValue));
    if (Number.isNaN(numeric)) {
      return { raw, valid: false, error: `Expected a number for "${FIELD_LABELS[field]}", got "${rawValue}"` };
    }
    return { raw, valid: true, field, fieldLabel: FIELD_LABELS[field], operator, value: numeric };
  });

  return { conditions };
}

function compare(fieldValue: string | number, operator: Operator, target: string | number): boolean {
  switch (operator) {
    case ">":
      return fieldValue > target;
    case "<":
      return fieldValue < target;
    case ">=":
      return fieldValue >= target;
    case "<=":
      return fieldValue <= target;
    case "=":
      return fieldValue === target;
    case "!=":
      return fieldValue !== target;
  }
}

export type ConditionResult = ParsedCondition & { passed: boolean; actual?: string | number };

/** Evaluates every valid condition against one stock, for the audit breakdown. */
export function evaluateConditions(stock: Stock, conditions: ParsedCondition[]): ConditionResult[] {
  return conditions.map((cond) => {
    if (!cond.valid || !cond.field || !cond.operator || cond.value === undefined) {
      return { ...cond, passed: false };
    }
    const actual = stock[cond.field];
    const normalizedActual = typeof actual === "string" ? actual.toLowerCase() : actual;
    const passed = compare(normalizedActual, cond.operator, cond.value);
    return { ...cond, passed, actual };
  });
}

export function matchesAll(stock: Stock, conditions: ParsedCondition[]): boolean {
  const validConditions = conditions.filter((c) => c.valid);
  if (validConditions.length === 0) return true;
  return evaluateConditions(stock, validConditions).every((c) => c.passed);
}
