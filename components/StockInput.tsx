
import React from 'react';
import type { AssetType, Market } from '../types';

interface InvestmentInputProps {
  investment: string;
  setInvestment: (investment: string) => void;
  assetType: AssetType;
  setAssetType: (assetType: AssetType) => void;
  market: Market;
  setMarket: (market: Market) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const assetTypes: AssetType[] = ['Stock', 'Crypto', 'Gold', 'Mutual Fund', 'Land'];

const AssetButton: React.FC<{
    value: AssetType;
    currentAssetType: AssetType;
    setAssetType: (asset: AssetType) => void;
}> = ({ value, currentAssetType, setAssetType }) => {
    const isActive = value === currentAssetType;
    return (
        <button
            type="button"
            onClick={() => setAssetType(value)}
            className={`flex-1 py-2 px-2 text-sm font-bold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary ${
                isActive
                ? 'bg-brand-primary text-white shadow-lg'
                : 'bg-base-300 text-content-200 hover:bg-base-100'
            }`}
        >
            {value}
        </button>
    );
};

export const InvestmentInput: React.FC<InvestmentInputProps> = ({
  investment,
  setInvestment,
  assetType,
  setAssetType,
  market,
  setMarket,
  onAnalyze,
  isLoading,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  const placeholderText = {
      Stock: "e.g., AAPL, GTCO",
      Crypto: "e.g., BTC, ETH",
      Gold: "e.g., Gold Spot, XAU",
      'Mutual Fund': "e.g., VOO, VFINX",
      Land: "e.g., Real estate in Lagos"
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className="block text-sm font-medium text-content-200 mb-2">
                Asset Type
            </label>
            <div className="flex flex-wrap gap-2 bg-base-300 rounded-lg p-1">
                {assetTypes.map(type => (
                    <AssetButton key={type} value={type} currentAssetType={assetType} setAssetType={setAssetType} />
                ))}
            </div>
        </div>
        
        <div className={`grid grid-cols-1 ${assetType === 'Stock' ? 'md:grid-cols-3' : 'md:grid-cols-1'} gap-4`}>
            <div className={assetType === 'Stock' ? 'md:col-span-2' : ''}>
                 <label htmlFor="investment" className="block text-sm font-medium text-content-200 mb-2">
                    Name / Symbol / Location
                </label>
                <input
                    id="investment"
                    type="text"
                    value={investment}
                    onChange={(e) => setInvestment(e.target.value.toUpperCase())}
                    placeholder={placeholderText[assetType]}
                    className="w-full px-4 py-3 bg-base-300 border border-base-100 rounded-md text-content-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                    disabled={isLoading}
                />
            </div>
            {assetType === 'Stock' && (
                <div>
                     <label className="block text-sm font-medium text-content-200 mb-2">
                        Market
                    </label>
                    <div className="flex space-x-2 bg-base-300 rounded-lg p-1">
                         <button
                            type="button"
                            onClick={() => setMarket('US')}
                            className={`w-full py-3 px-4 text-sm font-bold rounded-md transition-all duration-200 ${market === 'US' ? 'bg-brand-primary text-white shadow-lg' : 'bg-base-100 text-content-200'}`}
                        >US</button>
                        <button
                            type="button"
                            onClick={() => setMarket('Nigeria')}
                            className={`w-full py-3 px-4 text-sm font-bold rounded-md transition-all duration-200 ${market === 'Nigeria' ? 'bg-brand-primary text-white shadow-lg' : 'bg-base-100 text-content-200'}`}
                        >Nigeria</button>
                    </div>
                </div>
            )}
        </div>

      <button
        type="submit"
        className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary transition-transform duration-200 transform hover:scale-105 disabled:bg-base-300 disabled:cursor-not-allowed"
        disabled={isLoading || !investment}
      >
        {isLoading ? 'Analyzing...' : 'Analyze Investment'}
      </button>
    </form>
  );
};
