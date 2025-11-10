
import React from 'react';

export const Welcome: React.FC = () => {
    return (
        <div className="text-center p-10 bg-base-200 rounded-lg shadow-xl">
            <h2 className="text-3xl font-bold text-content-100 mb-4">Welcome to Investment Analyzer</h2>
            <p className="text-lg text-content-200 mb-6 max-w-2xl mx-auto">
                Get AI-powered insights for Stocks, Crypto, Gold, Mutual Funds, and Land. Choose an asset type, enter an identifier, and let Gemini provide a detailed analysis.
            </p>
            <div className="flex justify-center items-center gap-4 text-brand-primary">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span className="font-semibold">Start Analyzing Above</span>
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            </div>
        </div>
    );
};
