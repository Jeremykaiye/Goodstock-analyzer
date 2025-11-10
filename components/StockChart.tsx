
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { HistoricalDataPoint } from '../types';

interface StockChartProps {
  data: HistoricalDataPoint[];
}

export const StockChart: React.FC<StockChartProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <div className="text-center text-content-200">No historical data available.</div>;
    }

    const formattedData = data.map(d => ({
        ...d,
        date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));

    const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
            <div className="bg-base-100/80 backdrop-blur-sm p-3 border border-base-300 rounded-md shadow-lg">
                <p className="label text-content-100 font-bold">{`${label}`}</p>
                <p className="intro text-brand-primary">{`Price : ${payload[0].value.toFixed(2)}`}</p>
            </div>
            );
        }
        return null;
    };

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <LineChart
                    data={formattedData}
                    margin={{
                        top: 5,
                        right: 20,
                        left: -10,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
                    <XAxis dataKey="date" stroke="#D1D5DB" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#D1D5DB" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} domain={['dataMin', 'dataMax']}/>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{fontSize: "14px"}} />
                    <Line type="monotone" dataKey="price" stroke="#10B981" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#10B981', stroke: '#fff', strokeWidth: 2 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
