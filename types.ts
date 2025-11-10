
export type AssetType = 'Stock' | 'Gold' | 'Land' | 'Crypto' | 'Mutual Fund';
export type Market = 'US' | 'Nigeria';

export interface HistoricalDataPoint {
  date: string;
  price: number;
}

export interface KeyMetric {
    title: string;
    value: string;
}

export interface Prediction {
    timeframe: string;
    outlook: 'Bullish' | 'Bearish' | 'Neutral' | 'Volatile';
    reasoning: string;
}

export interface InvestmentAnalysis {
  assetType: AssetType;
  investmentName: string;
  symbol: string; // e.g., AAPL, BTC, GLD. For Land, could be the location.
  market?: string; // e.g., NASDAQ, Lagos Real Estate Market
  currentPrice?: string;
  priceChange?: string;
  keyMetrics: KeyMetric[];
  pros: string[];
  cons: string[];
  verdict: string;
  verdictReasoning: string;
  historicalData?: HistoricalDataPoint[];
  prediction?: Prediction;
}
