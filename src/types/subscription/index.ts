// ============================================================================
// WORKSPACE SECTIONS
// ============================================================================

export type WorkspaceSection = {
  visitorManagement: boolean;
  visitorRegistration: boolean;
  maintenanceSchedule: boolean;
  reports: boolean;
  analytics: boolean;
  documents: boolean;
  settings: boolean;
};

export type HRSection = {
  dashboard: { enabled: boolean; cost: number };
  employeeRecords: { enabled: boolean; cost: number };
  ledger: { enabled: boolean; cost: number };
  pTrack: { enabled: boolean; cost: number };
};

export type PayrollSection = {
  dashboard: { enabled: boolean; cost: number };
  salaryProcessing: { enabled: boolean; cost: number };
  ledger: { enabled: boolean; cost: number };
  pTrack: { enabled: boolean; cost: number };
};

export type InventorySection = {
  dashboard: { enabled: boolean; cost: number };
  stockManagement: { enabled: boolean; cost: number };
  ledger: { enabled: boolean; cost: number };
  pTrack: { enabled: boolean; cost: number };
};

export type VisitorSection = {
  visitors: boolean;
  passes: boolean;
  settings: boolean;
  reports: boolean;
};

export type PatrolSection = {
  patrols: boolean;
  completeRounds: boolean;
  patrolReports: boolean;
  security: boolean;
};

export type WorkspaceItems = {
  property: WorkspaceSection;
  hr: HRSection;
  payroll: PayrollSection;
  inventory: InventorySection;
  visitor: VisitorSection;
  patrol: PatrolSection;
};

// ============================================================================
// DELEGATE TYPES
// ============================================================================

export type Delegate = {
  id: string;
  name: string;
  position: string;
  endDate: Date;
};

export interface DelegateFormData {
  delegateId: string;
  endDate: Date;
}

// ============================================================================
// STORAGE TYPES
// ============================================================================

export type StorageOption = {
  id: string;
  name: string;
  space: string;
  cost: number;
};

export interface StorageFormData {
  storageId: string;
}

// ============================================================================
// USER SEATS TYPES
// ============================================================================

export type UserSeatsOption = {
  id: string;
  name: string;
  seats: string;
  cost: number;
};

export interface UserSeatsFormData {
  seatsId: string;
}

// ============================================================================
// SMS BUNDLE TYPES
// ============================================================================

export type SMSBundleOption = {
  id: string;
  name: string;
  features: string;
  cost: number;
};

export interface SMSBundleFormData {
  bundleId: string;
}

// ============================================================================
// COST CALCULATION TYPES
// ============================================================================

export type PropertyCosts = {
  visitorManagement: number;
  visitorRegistration: number;
  maintenanceSchedule: number;
  reports: number;
  analytics: number;
  documents: number;
  settings: number;
};

export type VisitorCosts = {
  visitors: number;
  passes: number;
  settings: number;
  reports: number;
};

export type PatrolCosts = {
  patrols: number;
  completeRounds: number;
  patrolReports: number;
  security: number;
};

// ============================================================================
// DIALOG STATE TYPES
// ============================================================================

export type DialogStates = {
  isUpdateDialogOpen: boolean;
  isStorageDialogOpen: boolean;
  isUserSeatsDialogOpen: boolean;
  isSSMSBundleDialogOpen: boolean;
};

// ============================================================================
// SELECTED ITEMS TYPES
// ============================================================================

export type SelectedItems = {
  selectedDelegate: Delegate | null;
  selectedStorage: StorageOption;
  selectedUserSeats: UserSeatsOption;
  selectedSSMSBundle: SMSBundleOption;
};

// ============================================================================
// WORKSPACE STATE TYPE
// ============================================================================

export type WorkspaceState = {
  workspaceItems: WorkspaceItems;
  dialogStates: DialogStates;
  selectedItems: SelectedItems;
};

// ============================================================================
// CONSTANT DATA
// ============================================================================

export const STORAGE_OPTIONS: StorageOption[] = [
  { id: "1", name: "Starter Kit - 10 Gb", space: "10 GB", cost: 0 },
  { id: "2", name: "Add 100 Gb", space: "100 GB", cost: 898 },
  { id: "3", name: "Add 500 Gb", space: "500 GB", cost: 4490 },
  { id: "4", name: "Add 1 Tb", space: "1 TB", cost: 8980 },
];

export const USER_SEATS_OPTIONS: UserSeatsOption[] = [
  { id: "1", name: "Starter Kit - 35 users", seats: "35", cost: 0 },
  { id: "2", name: "Add 5 users", seats: "5", cost: 1000.05 },
  { id: "3", name: "Add 20 users", seats: "20", cost: 3860.20 },
  { id: "4", name: "Add 100 users", seats: "100", cost: 17334.00 },
];

export const SMS_BUNDLE_OPTIONS: SMSBundleOption[] = [
  { id: "1", name: "Add 1,000 SMS", features: "1,000 SMS", cost: 791 },
  { id: "2", name: "Add 5,000 SMS", features: "5,000 SMS", cost: 3160 },
  { id: "3", name: "Add 10,000 SMS", features: "10,000 SMS", cost: 5539 },
];

export const DELEGATES: Delegate[] = [
  { id: "1", name: "John Smith", position: "Property Manager", endDate: new Date("2024-12-31") },
  { id: "2", name: "Sarah Johnson", position: "Assistant Manager", endDate: new Date("2024-11-30") },
  { id: "3", name: "Mike Davis", position: "Maintenance Supervisor", endDate: new Date("2024-10-31") },
];

export const DEFAULT_WORKSPACE_ITEMS: WorkspaceItems = {
  property: {
    visitorManagement: true,
    visitorRegistration: true,
    maintenanceSchedule: true,
    reports: true,
    analytics: true,
    documents: true,
    settings: true,
  },
  hr: {
    dashboard: { enabled: true, cost: 50 },
    employeeRecords: { enabled: true, cost: 30 },
    ledger: { enabled: true, cost: 25 },
    pTrack: { enabled: true, cost: 40 },
  },
  payroll: {
    dashboard: { enabled: true, cost: 60 },
    salaryProcessing: { enabled: true, cost: 45 },
    ledger: { enabled: true, cost: 35 },
    pTrack: { enabled: true, cost: 50 },
  },
  inventory: {
    dashboard: { enabled: true, cost: 40 },
    stockManagement: { enabled: true, cost: 30 },
    ledger: { enabled: true, cost: 25 },
    pTrack: { enabled: true, cost: 35 },
  },
  visitor: {
    visitors: true,
    passes: true,
    settings: true,
    reports: true,
  },
  patrol: {
    patrols: true,
    completeRounds: true,
    patrolReports: true,
    security: true,
  },
};

export const PROPERTY_COSTS: PropertyCosts = {
  visitorManagement: 30,
  visitorRegistration: 20,
  maintenanceSchedule: 40,
  reports: 25,
  analytics: 35,
  documents: 15,
  settings: 10,
};

export const VISITOR_COSTS: VisitorCosts = {
  visitors: 25,
  passes: 15,
  settings: 10,
  reports: 20,
};

export const PATROL_COSTS: PatrolCosts = {
  patrols: 30,
  completeRounds: 20,
  patrolReports: 15,
  security: 25,
};

// ============================================================================
// PLAN TYPES
// ============================================================================

// Use explicit exports to avoid naming conflicts
export * from './plan';
export * from './access';
export type {
  BillingInvoice,
  BillingItem,
  PaymentMethod,
  BillingAddress,
  BillingSettings,
  BillingStats,
  // Note: BillingAddress and PaymentMethod from billing.ts conflict with enhanced-plan.ts
  // Using the ones from billing.ts for consistency (they extend BaseEntity)
} from './billing';
export type {
  EnhancedSubscriptionPlan,
  SubscriptionFeature,
  SubscriptionModule,
  ModuleLimits,
  SubscriptionLimits,
  VolumeDiscount,
  CompanySubscription,
  SubscriptionStatus,
  ActiveModule,
  ModuleUsage,
  ModuleSettings,
  SubscriptionSettings,
  NotificationSettings,
  SecuritySettings,
  Invoice,
  InvoiceStatus,
  InvoiceItem,
  Tax,
  Discount,
  PaymentHistory,
  PaymentStatus,
  // Note: SubscriptionUsage from enhanced-plan.ts conflicts with plan.ts
  // Note: PaymentMethod and BillingAddress from enhanced-plan.ts conflict with billing.ts
  // Using the ones from plan.ts and billing.ts for consistency
} from './enhanced-plan';
