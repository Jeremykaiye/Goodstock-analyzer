
import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-10 bg-base-200 rounded-lg shadow-xl">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-primary"></div>
    <p className="mt-4 text-content-100 text-lg font-semibold">AI is thinking...</p>
    <p className="mt-1 text-content-200 text-sm">Crunching the numbers for you.</p>
  </div>
);
