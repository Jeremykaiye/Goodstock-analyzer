
import React from 'react';
import type { Prediction } from '../types';

interface PredictionDisplayProps {
  prediction: Prediction;
  isSubscribed: boolean;
  onSubscribe: () => void;
}

const OutlookPill: React.FC<{ outlook: string }> = ({ outlook }) => {
    const baseClasses = "px-5 py-1.5 text-lg font-bold rounded-full shadow-md";
    let colorClasses = "";

    switch (outlook.toLowerCase()) {
        case 'bullish':
            colorClasses = 'bg-success/80 text-white';
            break;
        case 'bearish':
            colorClasses = 'bg-danger/80 text-white';
            break;
        case 'neutral':
             colorClasses = 'bg-gray-500/80 text-white';
            break;
        case 'volatile':
            colorClasses = 'bg-yellow-500/80 text-white';
            break;
        default:
            colorClasses = 'bg-gray-500/80 text-white';
            break;
    }

    return <div className={`${baseClasses} ${colorClasses}`}>{outlook}</div>
}


export const PredictionDisplay: React.FC<PredictionDisplayProps> = ({ prediction, isSubscribed, onSubscribe }) => {
  if (!isSubscribed) {
    return (
        <div className="relative bg-base-200 rounded-lg shadow-xl p-6 overflow-hidden">
            <div className="absolute inset-0 bg-base-300/50 backdrop-blur-md z-10 flex flex-col justify-center items-center text-center p-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-content-100 mb-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <h3 className="text-2xl font-bold text-content-100 mb-2">Unlock Premium Insights</h3>
                <p className="text-content-200 mb-6">Subscribe to see the 3-6 month predictive analysis.</p>
                <button
                    onClick={onSubscribe}
                    className="py-3 px-8 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary transition-transform duration-200 transform hover:scale-105"
                >
                    Unlock
                </button>
            </div>
            {/* Blurred content underneath */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-brand-primary">AI Predictive Analysis</h3>
                <div className="text-center p-6 bg-base-100 rounded-lg flex flex-col items-center gap-3">
                    <h4 className="text-lg font-semibold text-content-200">{prediction.timeframe} Outlook</h4>
                    <OutlookPill outlook={prediction.outlook} />
                    <p className="max-w-2xl text-content-200 mt-2">{prediction.reasoning}</p>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-base-200 rounded-lg shadow-xl p-4 sm:p-6">
        <h3 className="text-2xl font-bold mb-4 text-brand-primary flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
            </svg>
            AI Predictive Analysis
        </h3>
        <div className="text-center p-6 bg-base-100 rounded-lg flex flex-col items-center gap-3">
            <h4 className="text-lg font-semibold text-content-200">{prediction.timeframe} Outlook</h4>
            <OutlookPill outlook={prediction.outlook} />
            <p className="max-w-2xl text-content-200 mt-2">{prediction.reasoning}</p>
        </div>
    </div>
  );
};
