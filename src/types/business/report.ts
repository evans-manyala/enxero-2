// Database table metadata
export interface DatabaseTable {
  name: string;
  displayName: string;
  description: string;
  columns: TableColumn[];
  relationships: TableRelationship[];
  recordCount: number;
  lastUpdated: Date;
}

export interface TableColumn {
  name: string;
  displayName: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'object';
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  isNullable: boolean;
  defaultValue?: unknown;
  description?: string;
}

export interface TableRelationship {
  fromTable: string;
  toTable: string;
  fromColumn: string;
  toColumn: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-many';
}

// Generated table schema
export interface GeneratedTable {
  id: string;
  name: string;
  description: string;
  sourceTables: string[];
  columns: GeneratedColumn[];
  filters: TableFilter[];
  aggregations: TableAggregation[];
  sortOrder: SortOrder[];
  data: unknown[];
  recordCount: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface GeneratedColumn {
  name: string;
  displayName: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  sourceColumn: string;
  sourceTable: string;
  isCalculated: boolean;
  calculation?: string;
  isVisible: boolean;
  isSortable: boolean;
  isFilterable: boolean;
}

export interface TableFilter {
  column: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'starts_with' | 'ends_with' | 'greater_than' | 'less_than' | 'between' | 'in' | 'not_in';
  value: unknown;
  secondValue?: unknown; // For 'between' operator
}

export interface TableAggregation {
  column: string;
  function: 'sum' | 'avg' | 'min' | 'max' | 'count' | 'distinct';
  alias?: string;
}

export interface SortOrder {
  column: string;
  direction: 'asc' | 'desc';
}

// Chart and widget types
export interface ChartWidget {
  id: string;
  name: string;
  description?: string;
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter' | 'table' | 'metric' | 'list';
  dataSource: string; // Reference to GeneratedTable
  configuration: ChartConfiguration;
  layout: WidgetLayout;
  isPublic: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  organizationId: string;
}

export interface ChartConfiguration {
  title?: string;
  subtitle?: string;
  xAxis?: AxisConfig;
  yAxis?: AxisConfig;
  series: SeriesConfig[];
  legend?: LegendConfig;
  tooltip?: TooltipConfig;
  colors?: string[];
  options?: Record<string, unknown>; // ECharts options
}

export interface AxisConfig {
  field: string;
  title?: string;
  type?: 'category' | 'value' | 'time';
  format?: string;
}

export interface SeriesConfig {
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  dataField: string;
  name?: string;
  color?: string;
  options?: Record<string, unknown>;
}

export interface LegendConfig {
  show: boolean;
  position?: 'top' | 'bottom' | 'left' | 'right';
  orient?: 'horizontal' | 'vertical';
}

export interface TooltipConfig {
  show: boolean;
  trigger?: 'item' | 'axis';
  formatter?: string;
}

export interface WidgetLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

// Dashboard types
export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  widgets: ChartWidget[];
  layout: DashboardLayout;
  isDefault: boolean;
  isPublic: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  organizationId: string;
}

export interface DashboardLayout {
  columns: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  gap: number;
  padding: number;
}

// Report designer state
export interface ReportDesignerState {
  currentStep: 'table-creation' | 'chart-building' | 'dashboard-config';
  selectedTables: string[];
  generatedTable?: GeneratedTable;
  selectedWidgets: ChartWidget[];
  currentWidget?: ChartWidget;
  dashboard?: Dashboard;
  isPreviewMode: boolean;
}

// Chart Builder Types

export type ChartType = 
  | "areachart"
  | "barchart"
  | "kpi"
  | "linechart"
  | "piechart"
  | "stackedbarchart"
  | "groupedbarchart";

// Additional business types for stores
export interface CompanySettings {
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId?: string;
  currency: string;
  timezone: string;
}

export interface ThemeSettings {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  accentColor: string;
  borderRadius: number;
  fontFamily: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  maintenanceAlerts: boolean;
  visitorAlerts: boolean;
  paymentReminders: boolean;
  reportAlerts: boolean;
}

export interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
  };
  ipWhitelist: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
  actionUrl?: string;
} 