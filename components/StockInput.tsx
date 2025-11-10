
import React from 'react';
import type { Market } from '../types';

interface StockInputProps {
  ticker: string;
  setTicker: (ticker: string) => void;
  market: Market;
  setMarket: (market: Market) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const MarketButton: React.FC<{
    label: string;
    value: Market;
    currentMarket: Market;
    setMarket: (market: Market) => void;
}> = ({ label, value, currentMarket, setMarket }) => {
    const isActive = value === currentMarket;
    return (
        <button
            onClick={() => setMarket(value)}
            className={`w-full py-3 px-4 text-sm font-bold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary ${
                isActive
                ? 'bg-brand-primary text-white shadow-lg'
                : 'bg-base-300 text-content-200 hover:bg-base-100'
            }`}
        >
            {label}
        </button>
    );
};


export const StockInput: React.FC<StockInputProps> = ({
  ticker,
  setTicker,
  market,
  setMarket,
  onAnalyze,
  isLoading,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
                 <label htmlFor="ticker" className="block text-sm font-medium text-content-200 mb-2">
                    Stock Ticker
                </label>
                <input
                    id="ticker"
                    type="text"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value.toUpperCase())}
                    placeholder="e.g., AAPL, GTCO"
                    className="w-full px-4 py-3 bg-base-300 border border-base-100 rounded-md text-content-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                    disabled={isLoading}
                />
            </div>
            <div>
                 <label className="block text-sm font-medium text-content-200 mb-2">
                    Market
                </label>
                <div className="flex space-x-2 bg-base-300 rounded-lg p-1">
                    <MarketButton label="US" value="US" currentMarket={market} setMarket={setMarket} />
                    <MarketButton label="Nigeria" value="Nigeria" currentMarket={market} setMarket={setMarket} />
                </div>
            </div>
        </div>

      <button
        type="submit"
        className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary transition-transform duration-200 transform hover:scale-105 disabled:bg-base-300 disabled:cursor-not-allowed"
        disabled={isLoading}
      >
        {isLoading ? 'Analyzing...' : 'Analyze Stock'}
      </button>
    </form>
  );
};
