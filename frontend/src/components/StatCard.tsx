import React from 'react';

interface StatCardProps {
    icon: string;
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: {
        value: number;
        isPositive: boolean;
    };
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtitle, trend }) => {
    return (
        <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{icon}</div>
                {trend && (
                    <div className={`flex items-center gap-1 text-sm font-semibold ${trend.isPositive ? 'text-green-500' : 'text-red-500'
                        }`}>
                        <span>{trend.isPositive ? '↑' : '↓'}</span>
                        <span>{Math.abs(trend.value)}%</span>
                    </div>
                )}
            </div>
            <div>
                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                    {title}
                </p>
                <p className="text-3xl font-bold mb-1">{value}</p>
                {subtitle && (
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
};

export default StatCard;
