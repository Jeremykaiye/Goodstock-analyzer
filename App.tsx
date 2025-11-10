
import React, { useState, useCallback } from 'react';
import { analyzeInvestment } from './services/geminiService';
import type { InvestmentAnalysis, AssetType, Market } from './types';
import { InvestmentInput } from './components/StockInput'; // Renamed component, not file
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { InvestmentChart } from './components/StockChart'; // Renamed component, not file
import { StatCard } from './components/StatCard';
import { Welcome } from './components/Welcome';
import { LoadingSpinner } from './components/LoadingSpinner';
import { PredictionDisplay } from './components/PredictionDisplay';

const App: React.FC = () => {
  const [investment, setInvestment] = useState<string>('');
  const [assetType, setAssetType] = useState<AssetType>('Stock');
  const [market, setMarket] = useState<Market>('US');
  const [analysis, setAnalysis] = useState<InvestmentAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const handleAnalyze = useCallback(async () => {
    if (!investment) {
      setError('Please enter an investment name, symbol, or location.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeInvestment(investment, assetType, assetType === 'Stock' ? market : null);
      setAnalysis(result);
    } catch (err) {
      setError(
        err instanceof Error ? `Analysis failed: ${err.message}` : 'An unknown error occurred.'
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [investment, assetType, market]);

  const getCurrencySymbol = () => {
      if (!analysis || !analysis.currentPrice) return '$';
      if (analysis.currentPrice.startsWith('₦')) return '₦';
      return '$';
  }

  return (
    <div className="min-h-screen bg-base-100 text-content-100 font-sans">
      <header className="bg-base-200/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-brand-primary tracking-wider flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
              <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
            </svg>
            Investment Analyzer
          </h1>
           <button
                onClick={() => setIsSubscribed(!isSubscribed)}
                className={`px-4 py-2 text-sm font-bold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary ${
                    isSubscribed
                    ? 'bg-success text-white'
                    : 'bg-brand-primary hover:bg-brand-secondary text-white'
                }`}
            >
                {isSubscribed ? 'Premium Active ✓' : 'Subscribe Now'}
            </button>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-base-200 rounded-lg shadow-xl p-6 mb-8">
          <InvestmentInput
            investment={investment}
            setInvestment={setInvestment}
            assetType={assetType}
            setAssetType={setAssetType}
            market={market}
            setMarket={setMarket}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </div>

        {error && (
          <div className="bg-danger/20 border border-danger text-danger px-4 py-3 rounded-lg relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {isLoading && <LoadingSpinner />}

        {!isLoading && !analysis && !error && <Welcome />}

        {analysis && (
          <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-4xl font-extrabold text-content-100">{analysis.investmentName} ({analysis.symbol.toUpperCase()})</h2>
                <p className="text-lg text-content-200">{analysis.market}</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {analysis.currentPrice && <StatCard title="Current Price" value={analysis.currentPrice} />}
                {analysis.priceChange && <StatCard title="Day's Change" value={analysis.priceChange} isChange={true} />}
                {analysis.keyMetrics.map(metric => (
                    <StatCard key={metric.title} title={metric.title} value={metric.value} />
                ))}
            </div>

            {analysis.historicalData && analysis.historicalData.length > 0 && (
                <div className="bg-base-200 rounded-lg shadow-xl p-4 sm:p-6">
                    <h3 className="text-2xl font-bold mb-4 text-brand-primary">30-Day Price Trend</h3>
                    <InvestmentChart data={analysis.historicalData} currencySymbol={getCurrencySymbol()} />
                </div>
            )}

            <div className="bg-base-200 rounded-lg shadow-xl p-4 sm:p-6">
                <AnalysisDisplay analysis={analysis} />
            </div>

            {analysis.prediction && (
                <PredictionDisplay
                    prediction={analysis.prediction}
                    isSubscribed={isSubscribed}
                    onSubscribe={() => setIsSubscribed(true)}
                />
            )}
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-content-200 text-sm">
        <p>Powered by Gemini. Not financial advice.</p>
      </footer>
    </div>
  );
};

export default App;
