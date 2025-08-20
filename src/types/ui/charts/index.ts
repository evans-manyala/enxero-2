// ============================================================================
// CHART COMPONENT PROPS
// ============================================================================

export interface BarChartProps {
  data: Array<{ name: string; value: number }>;
  xAxis: string;
  yAxis: string;
  title?: string;
  width?: string | number;
  height?: string | number;
  // Bar customization
  barColor?: string;
  // Colors
  gridColor?: string;
  textColor?: string;
  // Axis customization
  xAxisLabel?: string;
  yAxisLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  // Axis rotation
  xAxisRotation?: number;
  yAxisTickCount?: number;
  // Animation
  animationDuration?: number;
  // Interaction
  onClick?: (params: unknown) => void;
  onMouseEnter?: (params: unknown) => void;
  onMouseLeave?: (params: unknown) => void;
}

export interface LineChartProps {
  data: Array<{ name: string; value: number }>;
  xAxis: string;
  yAxis: string;
  title?: string;
  width?: string | number;
  height?: string | number;
  // Line customization
  lineWidth?: number;
  showSymbol?: boolean;
  // Colors
  lineColor?: string;
  textColor?: string;
  // Axis customization
  xAxisLabel?: string;
  yAxisLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  // Animation
  animationDuration?: number;
  // Interaction
  onClick?: (params: unknown) => void;
  onMouseEnter?: (params: unknown) => void;
  onMouseLeave?: (params: unknown) => void;
  smooth?: boolean;
  opacity?: number;
  gridColor?: string;
  areaColor?: string;
}

export interface AreaChartProps {
  data: Array<{ name: string; value: number }>;
  xAxis: string;
  yAxis: string;
  title?: string;
  width?: string | number;
  height?: string | number;
  // Line customization
  lineWidth?: number;
  showSymbol?: boolean;
  // Colors
  lineColor?: string;
  areaColor?: string;
  gridColor?: string;
  textColor?: string;
  // Axis customization
  xAxisLabel?: string;
  yAxisLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  // Area style
  opacity?: number;
  smooth?: boolean;
  // Animation
  animationDuration?: number;
  // Interaction
  onClick?: (params: unknown) => void;
  onMouseEnter?: (params: unknown) => void;
  onMouseLeave?: (params: unknown) => void;
}

export interface PieChartProps {
  data: PieChartData[];
  title?: string;
  width?: string | number;
  height?: string | number;
  // Pie customization
  radius?: string | string[];
  innerRadius?: string;
  // Colors
  colors?: string[];
  textColor?: string;
  fontFamily?: string;
  // Labels
  showLabels?: boolean;
  labelPosition?: 'inside' | 'outside' | 'center';
  // Legend
  showLegend?: boolean;
  legendPosition?: 'top' | 'bottom' | 'left' | 'right';
  // Tooltip
  showTooltip?: boolean;
  // Animation
  animationDuration?: number;
  // Interaction
  onClick?: (params: PieChartData) => void;
  onMouseEnter?: (params: PieChartData) => void;
  onMouseLeave?: (params: PieChartData) => void;
}

export interface PieChartData {
  name: string;
  value: number;
  color?: string;
}

export interface KPIProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}

export interface DashboardWidgetProps {
  config: ExtendedChartConfig;
  widgetData: unknown[];
  height?: string;
}

export interface ExtendedChartConfig extends Omit<ChartConfig, 'type'> {
  type: string;
}

export interface ChartConfig {
  chartType: string;
  title?: string;
  xAxis?: string;
  yAxis?: string;
  data?: unknown[];
  options?: unknown;
  // Bar chart properties
  barColor?: string;
  // Line chart properties
  lineColor?: string;
  lineWidth?: number;
  showSymbol?: boolean;
  // Area chart properties
  areaColor?: string;
  areaOpacity?: number;
  // Pie chart properties
  radius?: number;
  center?: string;
  colors?: string[];
  labelColor?: string;
  labelFontSize?: number;
  showLabels?: boolean;
  // Common properties
  xAxisLabel?: string;
  yAxisLabel?: string;
  textColor?: string;
  showGrid?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;
  animationDuration?: number;
  // Axis properties
  xAxisRotation?: number;
  yAxisTickCount?: number;
  min?: number;
  max?: number;
  axisLabelColor?: string;
  // Gauge properties
  showPointer?: boolean;
  valuePrefix?: string;
  valueSuffix?: string;
  backgroundColor?: string;
  fontSize?: number;
  showTrendIndicator?: boolean;
  gaugeColor?: string;
  // Line/Area properties
  smooth?: boolean;
  opacity?: number;
  gridColor?: string;
  // Aggregation
  aggregation?: 'none' | 'sum' | 'average' | 'count' | 'min' | 'max';
  // KPI properties
  decimalPlaces?: number;
  comparisonField?: string;
}

export type ChartType = 'barchart' | 'linechart' | 'areachart' | 'piechart' | 'kpi' | 'gauge';

export interface ChartDataPoint {
  x: string | number;
  y: number;
}

// ============================================================================
// CHART BUILDER PROPS
// ============================================================================

export interface ChartBuilderDialogProps {
  isOpen: boolean;
  onClose: () => void;
  tableData: TableRow[];
  columns: string[];
  onAddWidget: (config: ChartConfig) => void;
  initialConfig?: ChartConfig | null;
}

export interface TableRow {
  id?: number;
  [key: string]: string | number | boolean | null | undefined;
}
