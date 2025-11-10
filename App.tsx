
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { analyzeStock } from './services/geminiService';
import type { StockAnalysis, Market } from './types';
import { StockInput } from './components/StockInput';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { StockChart } from './components/StockChart';
import { StatCard } from './components/StatCard';
import { Welcome } from './components/Welcome';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [ticker, setTicker] = useState<string>('');
  const [market, setMarket] = useState<Market>('US');
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [liveData, setLiveData] = useState<Partial<StockAnalysis> | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);

  const cleanupSubscription = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return cleanupSubscription;
  }, []);

  useEffect(() => {
    cleanupSubscription();
    if (analysis) {
        setLiveData(analysis);
        intervalRef.current = window.setInterval(() => {
            setLiveData(prevData => {
                if (!prevData || !prevData.currentPrice || !prevData.tradingVolume || !analysis.openingPrice) return prevData;

                // Simulate price change
                const currencySymbol = prevData.currentPrice.charAt(0);
                const isNaira = currencySymbol === '₦';
                const currentPriceNum = parseFloat(prevData.currentPrice.replace(/[^0-9.-]+/g, ""));
                const fluctuation = (Math.random() - 0.5) * (currentPriceNum * 0.001);
                const newPriceNum = Math.max(0, currentPriceNum + fluctuation);
                const newPriceStr = `${currencySymbol}${newPriceNum.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

                // Simulate volume change
                const currentVolumeNum = parseFloat(prevData.tradingVolume.replace(/[^0-9.]/g, ''));
                const volumeMultiplier = prevData.tradingVolume.includes('M') ? 1000000 : prevData.tradingVolume.includes('k') ? 1000 : 1;
                const newVolume = currentVolumeNum * volumeMultiplier + Math.random() * 1000;
                const newVolumeStr = newVolume > 1000000 ? `${(newVolume / 1000000).toFixed(2)}M` : `${(newVolume / 1000).toFixed(2)}k`;

                // Recalculate day's change
                const openingPrice = analysis.openingPrice;
                const changeNum = newPriceNum - openingPrice;
                const changePercent = (changeNum / openingPrice) * 100;
                const sign = changeNum >= 0 ? '+' : '-';
                const changeStr = `${sign}${currencySymbol}${Math.abs(changeNum).toFixed(2)} (${sign}${changePercent.toFixed(2)}%)`;
                
                return {
                    ...prevData,
                    currentPrice: newPriceStr,
                    priceChange: changeStr,
                    tradingVolume: newVolumeStr,
                }
            });
        }, 3000); // Update every 3 seconds
    }
    
    return cleanupSubscription;

  }, [analysis]);


  const handleAnalyze = useCallback(async () => {
    if (!ticker) {
      setError('Please enter a stock ticker.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    setLiveData(null);
    cleanupSubscription();

    try {
      const result = await analyzeStock(ticker, market);
      setAnalysis(result);
    } catch (err) {
      setError(
        err instanceof Error ? `Analysis failed: ${err.message}` : 'An unknown error occurred.'
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [ticker, market]);

  const displayedData = liveData || analysis;

  return (
    <div className="min-h-screen bg-base-100 text-content-100 font-sans">
      <header className="bg-base-200/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-brand-primary tracking-wider flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
              <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
            </svg>
            Stonk Analyzer
          </h1>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-base-200 rounded-lg shadow-xl p-6 mb-8">
          <StockInput
            ticker={ticker}
            setTicker={setTicker}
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

        {analysis && displayedData && (
          <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-4xl font-extrabold text-content-100">{analysis.stockName} ({analysis.ticker.toUpperCase()})</h2>
                <p className="text-lg text-content-200">{analysis.exchange}</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <StatCard title="Current Price" value={displayedData.currentPrice || ''} isLive={true} />
                <StatCard title="Day's Change" value={displayedData.priceChange || ''} isChange={true} isLive={true} />
                <StatCard title="Trading Volume" value={displayedData.tradingVolume || ''} isLive={true} />
                <StatCard title="52-Week High" value={analysis.fiftyTwoWeekHigh} />
                <StatCard title="52-Week Low" value={analysis.fiftyTwoWeekLow} />
            </div>

            <div className="bg-base-200 rounded-lg shadow-xl p-4 sm:p-6">
              <h3 className="text-2xl font-bold mb-4 text-brand-primary">30-Day Price Trend</h3>
              <StockChart data={analysis.historicalData} />
            </div>

            <div className="bg-base-200 rounded-lg shadow-xl p-4 sm:p-6">
                <AnalysisDisplay analysis={analysis} />
            </div>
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
