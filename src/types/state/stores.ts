import { Property } from '../business/property';
import { Tenant } from '../business/tenant';
import { Visitor, Pass } from '../business/visitor';
// import { Maintenance } from '../business/maintenance'; // Removed maintenance module
import { Worker, WorkerSchedule, Shift } from '../business/worker';
import { Form, FormTemplate } from '../business/form';
import { ChartWidget, Dashboard, GeneratedTable, DatabaseTable } from '../business/report';
import { CompanySettings, ThemeSettings, NotificationSettings, SecuritySettings, Notification } from '../business/report';

// Core Business Stores
export interface PropertyStore {
  properties: Property[];
  addProperty: (property: Omit<Property, "id">) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  getProperty: (id: string) => Property | undefined;
}

export interface TenantStore {
  tenants: Tenant[];
  addTenant: (tenant: Omit<Tenant, "id">) => void;
  updateTenant: (id: string, tenant: Partial<Tenant>) => void;
  deleteTenant: (id: string) => void;
  getTenant: (id: string) => Tenant | undefined;
}

export interface VisitorStore {
  visitors: Visitor[];
  passes: Pass[];
  stats: {
    totalVisitors: number;
    checkedIn: number;
    checkedOut: number;
    expected: number;
  };
  isLoading: boolean;
  
  // Actions
  addVisitor: (visitor: Omit<Visitor, "id">) => void;
  updateVisitor: (id: string, visitor: Partial<Visitor>) => void;
  deleteVisitor: (id: string) => void;
  addPass: (pass: Omit<Pass, "id">) => void;
  updatePass: (id: string, pass: Partial<Pass>) => void;
  deletePass: (id: string) => void;
  getStats: () => void;
}

// export interface MaintenanceStore {
//   maintenanceRequests: Maintenance[];
//   isLoading: boolean;
//   
//   // Actions
//   addMaintenanceRequest: (request: Omit<Maintenance, "id">) => void;
//   updateMaintenanceRequest: (id: string, request: Partial<Maintenance>) => void;
//   deleteMaintenanceRequest: (id: string) => void;
//   getMaintenanceByProperty: (propertyId: string) => Maintenance[];
// }

export interface WorkerStore {
  workers: Worker[];
  schedules: WorkerSchedule[];
  shifts: Shift[];
  isLoading: boolean;
  
  // Actions
  addWorker: (worker: Omit<Worker, "id">) => void;
  updateWorker: (id: string, worker: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;
  assignWorkerToShift: (workerId: string, shiftId: string) => void;
  removeWorkerFromShift: (workerId: string, shiftId: string) => void;
}

// Studio & Design Stores
export interface ReportDesignerStore {
  // Table creation state
  availableTables: DatabaseTable[];
  selectedTables: string[];
  generatedTable?: GeneratedTable;
  
  // Chart building state
  widgets: ChartWidget[];
  currentWidget?: ChartWidget;
  dashboard?: Dashboard;
  
  // UI state
  currentStep: 'table-creation' | 'chart-building' | 'dashboard-config';
  isPreviewMode: boolean;
  isLoading: boolean;
  
  // Actions
  selectTables: (tableNames: string[]) => void;
  generateTable: (config: unknown) => Promise<void>;
  createWidget: (widget: Omit<ChartWidget, "id">) => void;
  updateWidget: (id: string, widget: Partial<ChartWidget>) => void;
  deleteWidget: (id: string) => void;
  saveDashboard: (dashboard: Dashboard) => Promise<void>;
  loadDashboard: (id: string) => Promise<void>;
}

export interface FormBuilderStore {
  forms: Form[];
  templates: FormTemplate[];
  currentForm?: Form;
  isLoading: boolean;
  
  // Actions
  createForm: (form: Omit<Form, "id">) => void;
  updateForm: (id: string, form: Partial<Form>) => void;
  deleteForm: (id: string) => void;
  publishForm: (id: string) => void;
  duplicateForm: (id: string) => void;
}

export interface DashboardStore {
  widgets: ChartWidget[];
  layout: unknown;
  isEditing: boolean;
  isLoading: boolean;
  
  // Actions
  addWidget: (widget: ChartWidget) => void;
  removeWidget: (widgetId: string) => void;
  updateWidgetLayout: (widgetId: string, layout: unknown) => void;
  saveLayout: () => Promise<void>;
  loadDashboard: (dashboardId: string) => Promise<void>;
}

// System & Settings Stores
export interface SettingsStore {
  company: CompanySettings;
  theme: ThemeSettings;
  notifications: NotificationSettings;
  security: SecuritySettings;
  isLoading: boolean;
  
  // Actions
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;
  updateThemeSettings: (settings: Partial<ThemeSettings>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updateSecuritySettings: (settings: Partial<SecuritySettings>) => void;
}

export interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  
  // Actions
  addNotification: (notification: Omit<Notification, "id">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
}

export interface ThemeStore {
  currentTheme: 'light' | 'dark' | 'system';
  customColors: Record<string, string>;
  isLoading: boolean;
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  updateCustomColors: (colors: Record<string, string>) => void;
  resetToDefault: () => void;
} 