export interface ChartConfig {
  type: 'linechart' | 'barchart' | 'piechart' | 'areachart' | 'stackedbarchart' | 'groupedbarchart' | 'kpi';
  xAxis: string;
  yAxis: string;
  groupField?: string;
  groupColors?: string[];
  xAxisLabel?: string;
  yAxisLabel?: string;
  lineColor?: string;
  barColor?: string;
  lineWidth?: number;
  showSymbol?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  textColor?: string;
  showTooltip?: boolean;
  animationDuration?: number;
  smooth?: boolean;
  opacity?: number;
  gridColor?: string;
  areaColor?: string;
  labelPosition?: string;
  labelAlign?: string;
  labelVerticalAlign?: string;
  labelRotate?: number;
  labelDistance?: number;
  labelFontSize?: number;
  barGap?: number | string;
  emphasisFocus?: string;
  // Add other chart-specific properties as needed
} 