
import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    isChange?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, isChange = false }) => {
    let valueColor = 'text-content-100';
    if (isChange) {
        if (value.startsWith('+')) {
            valueColor = 'text-success';
        } else if (value.startsWith('-')) {
            valueColor = 'text-danger';
        }
    }

    return (
        <div className={`bg-base-300 rounded-lg p-4 shadow-md transition-all duration-300 transform hover:-translate-y-1`}>
            <h4 className="text-sm font-medium text-content-200 mb-1 truncate">{title}</h4>
            <p className={`text-2xl font-bold transition-colors duration-300 ${valueColor}`}>{value}</p>
        </div>
    );
};
