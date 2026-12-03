export type Direction = "bullish" | "bearish" | "neutral";

export type Stock = {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  change_pct: number;
  rsi: number;
  volume_mult: number;
  confidence: number;
  direction: Direction;
};

// Representative sample data (not live market data — this is a prototype).
// Values are internally consistent: direction/change_pct/confidence track together.
export const STOCKS: Stock[] = [
  { ticker: "RELIANCE", name: "Reliance Industries", sector: "Energy", price: 2947.5, change_pct: 1.82, rsi: 64, volume_mult: 1.9, confidence: 87, direction: "bullish" },
  { ticker: "TATAMOTORS", name: "Tata Motors", sector: "Auto", price: 988.2, change_pct: 3.41, rsi: 71, volume_mult: 2.8, confidence: 91, direction: "bullish" },
  { ticker: "LT", name: "Larsen & Toubro", sector: "Infrastructure", price: 3612.0, change_pct: 0.64, rsi: 55, volume_mult: 1.1, confidence: 68, direction: "neutral" },
  { ticker: "HDFCBANK", name: "HDFC Bank", sector: "Banking", price: 1724.9, change_pct: -0.38, rsi: 44, volume_mult: 0.9, confidence: 52, direction: "neutral" },
  { ticker: "ICICIBANK", name: "ICICI Bank", sector: "Banking", price: 1256.4, change_pct: 1.15, rsi: 61, volume_mult: 1.6, confidence: 79, direction: "bullish" },
  { ticker: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom", price: 1689.3, change_pct: 2.07, rsi: 67, volume_mult: 2.2, confidence: 84, direction: "bullish" },
  { ticker: "TITAN", name: "Titan Company", sector: "Consumer", price: 3421.6, change_pct: -1.92, rsi: 33, volume_mult: 1.4, confidence: 71, direction: "bearish" },
  { ticker: "INFY", name: "Infosys", sector: "IT", price: 1842.0, change_pct: 0.21, rsi: 51, volume_mult: 0.8, confidence: 47, direction: "neutral" },
  { ticker: "TCS", name: "Tata Consultancy Services", sector: "IT", price: 4156.8, change_pct: -0.55, rsi: 42, volume_mult: 0.7, confidence: 39, direction: "neutral" },
  { ticker: "SUNPHARMA", name: "Sun Pharmaceutical", sector: "Pharma", price: 1789.5, change_pct: 0.08, rsi: 50, volume_mult: 1.0, confidence: 50, direction: "neutral" },
  { ticker: "AXISBANK", name: "Axis Bank", sector: "Banking", price: 1198.7, change_pct: 1.64, rsi: 63, volume_mult: 1.8, confidence: 81, direction: "bullish" },
  { ticker: "HCLTECH", name: "HCL Technologies", sector: "IT", price: 1889.2, change_pct: -2.31, rsi: 28, volume_mult: 2.4, confidence: 76, direction: "bearish" },
  { ticker: "HINDUNILVR", name: "Hindustan Unilever", sector: "Consumer", price: 2512.3, change_pct: 0.44, rsi: 58, volume_mult: 1.2, confidence: 62, direction: "neutral" },
  { ticker: "MARUTI", name: "Maruti Suzuki", sector: "Auto", price: 12845.0, change_pct: 2.68, rsi: 69, volume_mult: 2.1, confidence: 88, direction: "bullish" },
  { ticker: "ASIANPAINT", name: "Asian Paints", sector: "Consumer", price: 2389.9, change_pct: -3.12, rsi: 24, volume_mult: 3.1, confidence: 83, direction: "bearish" },
];
