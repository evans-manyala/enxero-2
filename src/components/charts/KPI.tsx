import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface KPIProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  trend?: number;
  comparison?: {
    value: number | string;
    label: string;
  };
  height?: number;
  width?: number;
  valueColor?: string;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  trendColor?: string;
  comparisonColor?: string;
  showTrend?: boolean;
  showComparison?: boolean;
  formatValue?: (value: number | string) => string;
  fontSize?: number;
}

export const KPI: React.FC<KPIProps> = ({
  value,
  prefix = '',
  suffix = '',
  trend,
  comparison,
  height = 200,
  width = 300,
  valueColor = '#000000',
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  trendColor = '#4CAF50',
  comparisonColor = '#666666',
  showTrend = true,
  showComparison = true,
  formatValue = (val) => String(val),
  fontSize,
}) => {
  const getTrendIcon = (trendValue: number) => {
    if (trendValue > 0) {
      return <ArrowUp className="h-4 w-4 text-green-500" />;
    } else if (trendValue < 0) {
      return <ArrowDown className="h-4 w-4 text-red-500" />;
    }
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getTrendColor = (trendValue: number) => {
    if (trendValue > 0) {
      return 'text-green-500';
    } else if (trendValue < 0) {
      return 'text-red-500';
    }
    return 'text-gray-500';
  };

  return (
    <div
      className="flex flex-col p-4 rounded-lg border bg-card"
      style={{ height, width }}
    >
      <div className="flex items-baseline gap-2">
        <div
          className="text-3xl font-bold"
          style={{ color: valueColor, fontSize: fontSize ? `${fontSize}px` : undefined }}
        >
          {prefix}{formatValue(value)}{suffix}
        </div>
        
        {showTrend && trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm ${getTrendColor(trend)}`}>
            {getTrendIcon(trend)}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      {showComparison && comparison && (
        <div className="mt-2 text-sm" style={{ color: comparisonColor }}>
          <span className="font-medium">{comparison.label}:</span>{' '}
          {prefix}{formatValue(comparison.value)}{suffix}
        </div>
      )}
    </div>
  );
}; 