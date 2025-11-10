
export type Market = 'US' | 'Nigeria';

export interface HistoricalDataPoint {
  date: string;
  price: number;
}

export interface StockAnalysis {
  stockName: string;
  ticker: string;
  exchange: string;
  currentPrice: string;
  priceChange: string;
  fiftyTwoWeekHigh: string;
  fiftyTwoWeekLow: string;
  tradingVolume: string;
  openingPrice: number;
  pros: string[];
  cons: string[];
  verdict: string;
  verdictReasoning: string;
  historicalData: HistoricalDataPoint[];
}
