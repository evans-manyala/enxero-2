// ============================================================================
// SUBSCRIPTION UTILITIES
// ============================================================================

import {
  WorkspaceItems,
  WorkspaceSection,
  HRSection,
  PayrollSection,
  InventorySection,
  VisitorSection,
  PatrolSection,
  StorageOption,
  UserSeatsOption,
  SMSBundleOption,
  Delegate,
  STORAGE_OPTIONS,
  USER_SEATS_OPTIONS,
  SMS_BUNDLE_OPTIONS,
  DEFAULT_WORKSPACE_ITEMS,
  PropertyCosts,
  VisitorCosts,
  PatrolCosts,
} from "@/types/subscription";

// ============================================================================
// TYPES FOR UTILITY FUNCTIONS
// ============================================================================

export type SubscriptionData = {
  workspaceItems: WorkspaceItems;
  selectedStorage: StorageOption;
  selectedUserSeats: UserSeatsOption;
  selectedSSMSBundle: SMSBundleOption;
  selectedDelegate: Delegate | null;
};

export type CostBreakdown = {
  total: number;
  property: number;
  hr: number;
  payroll: number;
  inventory: number;
  visitor: number;
  patrol: number;
  storage: number;
  userSeats: number;
  smsBundle: number;
};

export type FeatureValidation = {
  isValid: boolean;
  errorMessage?: string;
  warnings?: string[];
};

export type StorageUsage = {
  used: number;
  allocated: number;
  percentage: number;
  isNearLimit: boolean;
};

export type SMSUsage = {
  used: number;
  allocated: number;
  remaining: number;
  percentage: number;
  isNearLimit: boolean;
};

// ============================================================================
// COST CALCULATION FUNCTIONS
// ============================================================================

/**
 * Calculates total subscription cost including all features and plans
 */
export function calculateTotalCost(subscriptionData: SubscriptionData): CostBreakdown {
  const { workspaceItems, selectedStorage, selectedUserSeats, selectedSSMSBundle } = subscriptionData;
  
  // Calculate property costs
  const propertyCost = calculatePropertyCost(workspaceItems.property);
  
  // Calculate HR costs
  const hrCost = calculateHRCost(workspaceItems.hr);
  
  // Calculate Payroll costs
  const payrollCost = calculatePayrollCost(workspaceItems.payroll);
  
  // Calculate Inventory costs
  const inventoryCost = calculateInventoryCost(workspaceItems.inventory);
  
  // Calculate Visitor costs
  const visitorCost = calculateVisitorCost(workspaceItems.visitor);
  
  // Calculate Patrol costs
  const patrolCost = calculatePatrolCost(workspaceItems.patrol);
  
  const total = propertyCost + hrCost + payrollCost + inventoryCost + 
                visitorCost + patrolCost + selectedStorage.cost + 
                selectedUserSeats.cost + selectedSSMSBundle.cost;

  return {
    total,
    property: propertyCost,
    hr: hrCost,
    payroll: payrollCost,
    inventory: inventoryCost,
    visitor: visitorCost,
    patrol: patrolCost,
    storage: selectedStorage.cost,
    userSeats: selectedUserSeats.cost,
    smsBundle: selectedSSMSBundle.cost,
  };
}

/**
 * Calculates cost for property management features
 */
export function calculatePropertyCost(property: WorkspaceSection): number {
  const propertyCosts: PropertyCosts = {
    visitorManagement: 500,
    visitorRegistration: 300,
    maintenanceSchedule: 400,
    reports: 200,
    analytics: 600,
    documents: 250,
    settings: 100,
  };

  return Object.entries(property).reduce((total, [feature, isEnabled]) => {
    return total + (isEnabled ? propertyCosts[feature as keyof PropertyCosts] : 0);
  }, 0);
}

/**
 * Calculates cost for HR features
 */
export function calculateHRCost(hr: HRSection): number {
  return Object.values(hr).reduce((total, item) => {
    return total + (item.enabled ? item.cost : 0);
  }, 0);
}

/**
 * Calculates cost for Payroll features
 */
export function calculatePayrollCost(payroll: PayrollSection): number {
  return Object.values(payroll).reduce((total, item) => {
    return total + (item.enabled ? item.cost : 0);
  }, 0);
}

/**
 * Calculates cost for Inventory features
 */
export function calculateInventoryCost(inventory: InventorySection): number {
  return Object.values(inventory).reduce((total, item) => {
    return total + (item.enabled ? item.cost : 0);
  }, 0);
}

/**
 * Calculates cost for Visitor management features
 */
export function calculateVisitorCost(visitor: VisitorSection): number {
  const visitorCosts: VisitorCosts = {
    visitors: 400,
    passes: 200,
    settings: 150,
    reports: 100,
  };

  return Object.entries(visitor).reduce((total, [feature, isEnabled]) => {
    return total + (isEnabled ? visitorCosts[feature as keyof VisitorCosts] : 0);
  }, 0);
}

/**
 * Calculates cost for Patrol management features
 */
export function calculatePatrolCost(patrol: PatrolSection): number {
  const patrolCosts: PatrolCosts = {
    patrols: 350,
    completeRounds: 250,
    patrolReports: 200,
    security: 300,
  };

  return Object.entries(patrol).reduce((total, [feature, isEnabled]) => {
    return total + (isEnabled ? patrolCosts[feature as keyof PatrolCosts] : 0);
  }, 0);
}

// ============================================================================
// FEATURE MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Validates if a feature can be toggled
 */
export function validateFeatureToggle(
  section: keyof WorkspaceItems,
  feature: string,
  currentData: SubscriptionData
): FeatureValidation {
  const { workspaceItems } = currentData;

  // Check if feature exists in the section
  if (!(feature in workspaceItems[section])) {
    return {
      isValid: false,
      errorMessage: `Feature '${feature}' does not exist in section '${section}'`,
    };
  }

  // Business rule: Can't disable HR if Payroll is active
  if (section === 'hr' && feature === 'employeeRecords') {
    const payrollActive = Object.values(workspaceItems.payroll).some(item => item.enabled);
    if (payrollActive) {
      return {
        isValid: false,
        errorMessage: "Cannot disable HR Employee Records while Payroll features are active",
      };
    }
  }

  // Business rule: Can't disable Payroll if HR is active
  if (section === 'payroll' && feature === 'salaryProcessing') {
    const hrActive = Object.values(workspaceItems.hr).some(item => item.enabled);
    if (hrActive) {
      return {
        isValid: false,
        errorMessage: "Cannot disable Payroll Salary Processing while HR features are active",
      };
    }
  }

  return { isValid: true };
}

/**
 * Toggles a feature and returns updated subscription data
 */
export function toggleFeature(
  section: keyof WorkspaceItems,
  feature: string,
  currentData: SubscriptionData
): SubscriptionData {
  const validation = validateFeatureToggle(section, feature, currentData);
  
  if (!validation.isValid) {
    throw new Error(validation.errorMessage);
  }

  const updatedData = { ...currentData };
  const sectionData = updatedData.workspaceItems[section];

  if (typeof sectionData[feature as keyof typeof sectionData] === 'boolean') {
    // Boolean features (property, visitor, patrol)
    (sectionData as Record<string, unknown>)[feature] = !(sectionData as Record<string, unknown>)[feature];
  } else {
    // Object features with enabled property (hr, payroll, inventory)
    const item = (sectionData as Record<string, unknown>)[feature];
    if (item && typeof item === 'object' && 'enabled' in item) {
      (item as { enabled: boolean }).enabled = !(item as { enabled: boolean }).enabled;
    }
  }

  return updatedData;
}

// ============================================================================
// STORAGE MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Validates storage plan change
 */
export function validateStorageChange(
  newStorageId: string,
  currentData: SubscriptionData
): FeatureValidation {
  const newStorage = STORAGE_OPTIONS.find(s => s.id === newStorageId);
  
  if (!newStorage) {
    return {
      isValid: false,
      errorMessage: "Invalid storage plan selected",
    };
  }

  const currentStorage = currentData.selectedStorage;
  
  // Check if downgrading storage
  if (newStorage.cost < currentStorage.cost) {
    return {
      isValid: false,
      errorMessage: "Storage downgrades are not allowed. Please contact support.",
      warnings: ["Downgrading storage may result in data loss"],
    };
  }

  return { isValid: true };
}

/**
 * Updates storage plan
 */
export function updateStoragePlan(
  storageId: string,
  currentData: SubscriptionData
): SubscriptionData {
  const validation = validateStorageChange(storageId, currentData);
  
  if (!validation.isValid) {
    throw new Error(validation.errorMessage);
  }

  const newStorage = STORAGE_OPTIONS.find(s => s.id === storageId);
  if (!newStorage) {
    throw new Error("Invalid storage plan");
  }

  return {
    ...currentData,
    selectedStorage: newStorage,
  };
}

/**
 * Calculates storage usage (mock function - replace with actual API call)
 */
export function getStorageUsage(): StorageUsage {
  // This would typically call an API to get actual usage
  const used = 750; // GB
  const allocated = 1024; // GB (1TB)
  const percentage = (used / allocated) * 100;
  
  return {
    used,
    allocated,
    percentage,
    isNearLimit: percentage > 80,
  };
}

// ============================================================================
// USER SEATS MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Validates user seats change
 */
export function validateUserSeatsChange(
  seatsId: string,
  currentData: SubscriptionData
): FeatureValidation {
  const newSeats = USER_SEATS_OPTIONS.find(s => s.id === seatsId);
  
  if (!newSeats) {
    return {
      isValid: false,
      errorMessage: "Invalid user seats plan selected",
    };
  }

  const currentSeats = currentData.selectedUserSeats;
  
  // Check if downgrading seats
  if (newSeats.cost < currentSeats.cost) {
    return {
      isValid: false,
      errorMessage: "User seats downgrades are not allowed. Please contact support.",
      warnings: ["Downgrading seats may affect active users"],
    };
  }

  return { isValid: true };
}

/**
 * Updates user seats plan
 */
export function updateUserSeats(
  seatsId: string,
  currentData: SubscriptionData
): SubscriptionData {
  const validation = validateUserSeatsChange(seatsId, currentData);
  
  if (!validation.isValid) {
    throw new Error(validation.errorMessage);
  }

  const newSeats = USER_SEATS_OPTIONS.find(s => s.id === seatsId);
  if (!newSeats) {
    throw new Error("Invalid user seats plan");
  }

  return {
    ...currentData,
    selectedUserSeats: newSeats,
  };
}

/**
 * Gets active user count (mock function - replace with actual API call)
 */
export function getActiveUserCount(): number {
  // This would typically call an API to get actual user count
  return 45; // Mock active users
}

// ============================================================================
// SMS BUNDLE MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Validates SMS bundle change
 */
export function validateSMSBundleChange(
  bundleId: string,
  _currentData: SubscriptionData
): FeatureValidation {
  const newBundle = SMS_BUNDLE_OPTIONS.find(b => b.id === bundleId);
  
  if (!newBundle) {
    return {
      isValid: false,
      errorMessage: "Invalid SMS bundle selected",
    };
  }

  return { isValid: true };
}

/**
 * Updates SMS bundle plan
 */
export function updateSMSBundle(
  bundleId: string,
  _currentData: SubscriptionData
): SubscriptionData {
  const validation = validateSMSBundleChange(bundleId, _currentData);
  
  if (!validation.isValid) {
    throw new Error(validation.errorMessage);
  }

  const newBundle = SMS_BUNDLE_OPTIONS.find(b => b.id === bundleId);
  if (!newBundle) {
    throw new Error("Invalid SMS bundle");
  }

  return {
    ..._currentData,
    selectedSSMSBundle: newBundle,
  };
}

/**
 * Gets SMS usage (mock function - replace with actual API call)
 */
export function getSMSUsage(): SMSUsage {
  // This would typically call an API to get actual SMS usage
  const used = 350; // SMS sent this month
  const allocated = 500; // SMS in current bundle
  const remaining = allocated - used;
  const percentage = (used / allocated) * 100;
  
  return {
    used,
    allocated,
    remaining,
    percentage,
    isNearLimit: percentage > 80,
  };
}

// ============================================================================
// DELEGATE MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * Validates delegate assignment
 */
export function validateDelegateAssignment(
  delegateId: string,
  endDate: Date,
  _currentData: SubscriptionData
): FeatureValidation {
  if (!delegateId) {
    return {
      isValid: false,
      errorMessage: "Delegate ID is required",
    };
  }

  if (endDate <= new Date()) {
    return {
      isValid: false,
      errorMessage: "End date must be in the future",
    };
  }

  return { isValid: true };
}

/**
 * Assigns a delegate
 */
export function assignDelegate(
  delegateId: string,
  endDate: Date,
  currentData: SubscriptionData
): SubscriptionData {
  const validation = validateDelegateAssignment(delegateId, endDate, currentData);
  
  if (!validation.isValid) {
    throw new Error(validation.errorMessage);
  }

  // Mock delegate data - replace with actual API call
  const delegate: Delegate = {
    id: delegateId,
    name: "John Doe", // This would come from API
    position: "Manager", // This would come from API
    endDate,
  };

  return {
    ...currentData,
    selectedDelegate: delegate,
  };
}

/**
 * Removes delegate assignment
 */
export function removeDelegate(_currentData: SubscriptionData): SubscriptionData {
  return {
    ..._currentData,
    selectedDelegate: null,
  };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Formats cost for display
 */
export function formatCost(cost: number, currency: string = "KES"): string {
  return `${currency} ${cost.toLocaleString()}`;
}

/**
 * Formats percentage for display
 */
export function formatPercentage(percentage: number): string {
  return `${percentage.toFixed(1)}%`;
}

/**
 * Gets default subscription data
 */
export function getDefaultSubscriptionData(): SubscriptionData {
  return {
    workspaceItems: DEFAULT_WORKSPACE_ITEMS,
    selectedStorage: STORAGE_OPTIONS[1], // 1TB plan
    selectedUserSeats: USER_SEATS_OPTIONS[2], // 1000 seats
    selectedSSMSBundle: SMS_BUNDLE_OPTIONS[1], // Standard SMS
    selectedDelegate: null,
  };
}

/**
 * Validates complete subscription data
 */
export function validateSubscriptionData(data: SubscriptionData): FeatureValidation {
  if (!data.workspaceItems) {
    return {
      isValid: false,
      errorMessage: "Workspace items are required",
    };
  }

  if (!data.selectedStorage) {
    return {
      isValid: false,
      errorMessage: "Storage plan is required",
    };
  }

  if (!data.selectedUserSeats) {
    return {
      isValid: false,
      errorMessage: "User seats plan is required",
    };
  }

  if (!data.selectedSSMSBundle) {
    return {
      isValid: false,
      errorMessage: "SMS bundle is required",
    };
  }

  return { isValid: true };
} 