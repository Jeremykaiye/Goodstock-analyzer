
import React, { useState, useEffect } from 'react';

interface StatCardProps {
    title: string;
    value: string;
    isChange?: boolean;
    isLive?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, isChange = false, isLive = false }) => {
    const [isUpdating, setIsUpdating] = useState(false);
    
    let valueColor = 'text-content-100';
    if (isChange) {
        if (value.startsWith('+')) {
            valueColor = 'text-success';
        } else if (value.startsWith('-')) {
            valueColor = 'text-danger';
        }
    }

    useEffect(() => {
        if (isLive) {
            setIsUpdating(true);
            const timer = setTimeout(() => setIsUpdating(false), 300);
            return () => clearTimeout(timer);
        }
    }, [value, isLive]);
    
    const updateClass = isUpdating ? 'bg-brand-secondary/30' : '';

    return (
        <div className={`bg-base-300 rounded-lg p-4 shadow-md transition-all duration-300 transform hover:-translate-y-1 ${updateClass}`}>
            <h4 className="text-sm font-medium text-content-200 mb-1 truncate">{title}</h4>
            <p className={`text-2xl font-bold transition-colors duration-300 ${valueColor}`}>{value}</p>
        </div>
    );
};
