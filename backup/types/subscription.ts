// Workspace Page Data Types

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
  { id: "1", name: "Basic Storage", space: "500 GB", cost: 50 },
  { id: "2", name: "Standard Storage", space: "1 TB", cost: 100 },
  { id: "3", name: "Premium Storage", space: "2 TB", cost: 180 },
  { id: "4", name: "Enterprise Storage", space: "5 TB", cost: 400 },
];

export const USER_SEATS_OPTIONS: UserSeatsOption[] = [
  { id: "1", name: "Starter", seats: "100", cost: 199 },
  { id: "2", name: "Business", seats: "500", cost: 499 },
  { id: "3", name: "Professional", seats: "1000", cost: 899 },
  { id: "4", name: "Enterprise", seats: "2500", cost: 1999 },
];

export const SMS_BUNDLE_OPTIONS: SMSBundleOption[] = [
  { id: "1", name: "Basic SMS", features: "100 SMS/month", cost: 299 },
  { id: "2", name: "Standard SMS", features: "500 SMS/month", cost: 599 },
  { id: "3", name: "Premium SMS", features: "1000 SMS/month", cost: 999 },
  { id: "4", name: "Enterprise SMS", features: "Unlimited SMS", cost: 1999 },
];

export const PROPERTY_COSTS: PropertyCosts = {
  visitorManagement: 3500,
  visitorRegistration: 2500,
  maintenanceSchedule: 4000,
  reports: 2000,
  analytics: 1500,
  documents: 1500,
  settings: 1000,
};

export const VISITOR_COSTS: VisitorCosts = {
  visitors: 4500,
  passes: 3000,
  settings: 2500,
  reports: 2000,
};

export const PATROL_COSTS: PatrolCosts = {
  patrols: 3500,
  completeRounds: 2500,
  patrolReports: 2000,
  security: 2000,
};

// ============================================================================
// DEFAULT WORKSPACE STATE
// ============================================================================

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
    dashboard: { enabled: true, cost: 2500 },
    employeeRecords: { enabled: true, cost: 5000 },
    ledger: { enabled: true, cost: 3000 },
    pTrack: { enabled: true, cost: 4000 },
  },
  payroll: {
    dashboard: { enabled: true, cost: 3000 },
    salaryProcessing: { enabled: true, cost: 8000 },
    ledger: { enabled: true, cost: 3500 },
    pTrack: { enabled: true, cost: 4500 },
  },
  inventory: {
    dashboard: { enabled: true, cost: 2000 },
    stockManagement: { enabled: true, cost: 6000 },
    ledger: { enabled: true, cost: 2500 },
    pTrack: { enabled: true, cost: 3500 },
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