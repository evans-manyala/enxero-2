import React from 'react';
import { LineChart } from './LineChart';
import { BarChart } from './BarChart';
import { AreaChart } from './AreaChart';
import { PieChart } from './PieChart';
import { KPI } from './KPI';
import { ChartConfig } from '@/types/ui/charts';

// Extended ChartConfig to handle both ChartBuilderDialog and types/chart ChartConfig
interface ExtendedChartConfig extends Omit<ChartConfig, 'type'> {
  chartType: string;
  type?: string;
}

interface DashboardWidgetProps {
  config: ExtendedChartConfig;
  widgetData: unknown[];
  height?: number | string;
}

interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number | boolean | null | undefined;
}

const transformToChartData = (data: unknown[], xAxis: string, yAxis: string): ChartDataPoint[] => {
  return data.map((item) => {
    const obj = item as Record<string, unknown>;
    let name = "";
    let value = 0;
    
    const xVal = obj[xAxis];
    const yVal = obj[yAxis];
    
    if (typeof xVal === "string" || typeof xVal === "number") {
      name = String(xVal);
    }
    
    if (typeof yVal === "number") {
      value = yVal;
    } else if (typeof yVal === "string") {
      const parsed = parseFloat(yVal);
      value = isNaN(parsed) ? 0 : parsed;
    }
    
    return { name, value };
  });
};

export const DashboardWidget: React.FC<DashboardWidgetProps> = ({
  config,
  widgetData,
  height = "400px"
}) => {
  const chartData = transformToChartData(widgetData, config.xAxis || "", config.yAxis || "");
  
  // Map chartType to type for compatibility
  const chartType = config.chartType || config.type;

  switch (chartType) {
    case "linechart":
      return (
        <LineChart
          data={chartData}
          xAxis={config.xAxis || ""}
          yAxis={config.yAxis || ""}
          height={height}
          lineColor={config.lineColor}
          lineWidth={config.lineWidth}
          showSymbol={config.showSymbol}
          showGrid={config.showGrid}
          showLegend={config.showLegend}
          textColor={config.textColor}
          xAxisLabel={config.xAxisLabel || config.xAxis}
          yAxisLabel={config.yAxisLabel || config.yAxis}
          showTooltip={config.showTooltip}
          animationDuration={config.animationDuration}
          smooth={config.smooth}
          opacity={config.opacity}
          gridColor={config.gridColor}
        />
      );

    case "barchart":
      return (
        <BarChart
          data={chartData}
          xAxis={config.xAxis || ""}
          yAxis={config.yAxis || ""}
          height={height}
          barColor={config.barColor}
          xAxisLabel={config.xAxisLabel || config.xAxis}
          yAxisLabel={config.yAxisLabel || config.yAxis}
          showGrid={config.showGrid}
          showLegend={config.showLegend}
          showTooltip={config.showTooltip}
        />
      );

    case "areachart":
      return (
        <AreaChart
          data={chartData}
          xAxis={config.xAxis || ""}
          yAxis={config.yAxis || ""}
          height={height}
          lineColor={config.lineColor}
          areaColor={config.areaColor}
          showGrid={config.showGrid}
          showLegend={config.showLegend}
          showTooltip={config.showTooltip}
          xAxisLabel={config.xAxisLabel || config.xAxis}
          yAxisLabel={config.yAxisLabel || config.yAxis}
        />
      );

    case "piechart":
      return (
        <PieChart
          data={chartData}
          height={height}
          showLegend={config.showLegend}
          showTooltip={config.showTooltip}
          showLabels={true}
          labelPosition="outside"
          legendPosition="bottom"
          textColor={config.textColor}
          fontFamily="Work Sans"
        />
      );

    case "kpi":
      const kpiValue = chartData[0]?.value || 0;
      return (
        <div className="flex items-center justify-center h-full w-full">
          <KPI
            value={kpiValue}
            prefix=""
            suffix=""
            valueColor={config.textColor}
            fontSize={config.labelFontSize}
            showTrend={false}
            trend={0}
            comparison={{ value: 0, label: "Previous Period" }}
            formatValue={(val) => String(val)}
          />
        </div>
      );

    default:
      console.warn(`Unsupported chart type: ${chartType}`);
      return (
        <div className="flex items-center justify-center h-full w-full text-gray-500">
          Unsupported chart type: {chartType}
        </div>
      );
  }
}; 