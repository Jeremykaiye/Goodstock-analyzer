import React from 'react';
import type { InvestmentAnalysis } from '../types';

const VerdictPill: React.FC<{ verdict: string }> = ({ verdict }) => {
    const baseClasses = "px-6 py-2 text-xl font-bold rounded-full shadow-lg";
    let colorClasses = "";

    switch (verdict.toLowerCase()) {
        case 'strong buy':
        case 'buy':
            colorClasses = 'bg-success/80 text-white';
            break;
        case 'strong sell':
        case 'sell':
            colorClasses = 'bg-danger/80 text-white';
            break;
        case 'hold':
        case 'speculative':
            colorClasses = 'bg-yellow-500/80 text-white';
            break;
        default:
            colorClasses = 'bg-gray-500/80 text-white';
            break;
    }

    return <div className={`${baseClasses} ${colorClasses}`}>{verdict}</div>
}

const AnalysisSection: React.FC<{ title: string; items: string[]; icon: JSX.Element; color: 'green' | 'red' }> = ({ title, items, icon, color }) => {
    const borderColor = color === 'green' ? 'border-success' : 'border-danger';
    return (
        <div>
            <h3 className={`text-2xl font-bold flex items-center gap-3 mb-4 border-l-4 ${borderColor} pl-3`}>
                {icon}
                {title}
            </h3>
            <ul className="space-y-3 list-inside">
                {items.map((item, index) => (
                    <li key={index} className="flex items-start">
                        <span className="text-brand-primary mr-3 mt-1">&#10003;</span>
                        <span className="text-content-200">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export const AnalysisDisplay: React.FC<{ analysis: InvestmentAnalysis }> = ({ analysis }) => {
  return (
    <div className="space-y-8">
      <div className="text-center p-6 bg-base-100 rounded-lg flex flex-col items-center gap-4">
          <h3 className="text-xl font-semibold text-content-200">AI Verdict</h3>
          <VerdictPill verdict={analysis.verdict} />
          <p className="max-w-2xl text-content-200 mt-2">{analysis.verdictReasoning}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnalysisSection 
            title="Pros / Upsides"
            items={analysis.pros}
            color="green"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-success" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
        />
        <AnalysisSection 
            title="Cons / Risks"
            items={analysis.cons}
            color="red"
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-danger" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v4a1 1 0 102 0V7zm-1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>}
        />
      </div>
    </div>
  );
};
