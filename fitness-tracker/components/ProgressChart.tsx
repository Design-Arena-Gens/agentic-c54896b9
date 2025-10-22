'use client';

import { ProgressEntry } from '@/types';
import { useMemo } from 'react';

interface ProgressChartProps {
  entries: ProgressEntry[];
  metric: 'weight' | 'bodyFat' | 'chest' | 'waist' | 'hips';
}

export default function ProgressChart({ entries, metric }: ProgressChartProps) {
  const chartData = useMemo(() => {
    const sorted = [...entries]
      .filter(e => {
        if (metric === 'weight') return e.weight !== undefined;
        if (metric === 'bodyFat') return e.bodyFat !== undefined;
        return e.measurements?.[metric] !== undefined;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (sorted.length === 0) return null;

    const values = sorted.map(e => {
      if (metric === 'weight') return e.weight!;
      if (metric === 'bodyFat') return e.bodyFat!;
      return e.measurements![metric]!;
    });

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;

    return sorted.map((entry, index) => {
      let value: number;
      if (metric === 'weight') value = entry.weight!;
      else if (metric === 'bodyFat') value = entry.bodyFat!;
      else value = entry.measurements![metric]!;

      return {
        date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value,
        percentage: ((value - minValue) / range) * 100,
      };
    });
  }, [entries, metric]);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-500">
        No data available for {metric}
      </div>
    );
  }

  const latestValue = chartData[chartData.length - 1].value;
  const firstValue = chartData[0].value;
  const change = latestValue - firstValue;
  const changePercent = ((change / firstValue) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold capitalize">{metric}</h3>
        <div className="text-right">
          <div className="text-2xl font-bold">{latestValue.toFixed(1)}</div>
          <div className={`text-sm ${change < 0 ? 'text-green-600' : change > 0 ? 'text-red-600' : 'text-gray-600'}`}>
            {change > 0 ? '+' : ''}{change.toFixed(1)} ({changePercent}%)
          </div>
        </div>
      </div>

      <div className="relative h-48">
        <svg width="100%" height="100%" className="overflow-visible">
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            points={chartData.map((point, index) => {
              const x = (index / (chartData.length - 1)) * 100;
              const y = 100 - point.percentage;
              return `${x}%,${y}%`;
            }).join(' ')}
          />
          {chartData.map((point, index) => {
            const x = (index / (chartData.length - 1)) * 100;
            const y = 100 - point.percentage;
            return (
              <g key={index}>
                <circle
                  cx={`${x}%`}
                  cy={`${y}%`}
                  r="4"
                  fill="#3b82f6"
                  className="hover:r-6 cursor-pointer"
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex justify-between mt-4 text-xs text-gray-500">
        {chartData.map((point, index) => (
          index % Math.ceil(chartData.length / 5) === 0 || index === chartData.length - 1 ? (
            <span key={index}>{point.date}</span>
          ) : null
        ))}
      </div>
    </div>
  );
}
