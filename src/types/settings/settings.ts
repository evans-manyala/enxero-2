import { BaseEntity } from '@/types/core/base';
import { SubscriptionTier } from '@/types/core/enums';
// import { SettingsPermission } from '@/types/rbac/settingsPermissions'; // TODO: Create this file

export interface Settings extends BaseEntity {
  id: string;
  companyId: string;
  category: SettingsCategory;
  key: string;
  value: unknown;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  description: string;
  isRequired: boolean;
  isSystem: boolean;
  validation?: SettingsValidation;
  metadata?: Record<string, unknown>;
  // RBAC Integration
  requiredPermission?: string; // TODO: Replace with SettingsPermission type
  visibleToRoles?: string[];
  editableByRoles?: string[];
  auditLevel?: 'none' | 'basic' | 'detailed';
  lastModifiedBy?: string;
  lastModifiedAt?: Date;
  version?: number;
  isEncrypted?: boolean;
  encryptionLevel?: 'basic' | 'standard' | 'high';
}

export type SettingsCategory = 
  | 'company' | 'security' | 'notifications' | 'regional'
  | 'printing' | 'email' | 'payments' | 'reports'
  | 'theme' | 'data' | 'help' | 'journals'
  | 'user_management' | 'role_management' | 'audit_logs'
  | 'integrations' | 'workflows' | 'compliance';

export interface SettingsValidation {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  min?: number;
  max?: number;
  enum?: string[];
  custom?: (value: unknown) => boolean;
  // RBAC Validation
  permissionCheck?: (userId: string, companyId: string) => Promise<boolean>;
  roleCheck?: (userRoles: string[]) => boolean;
  subscriptionTierCheck?: (userTier: SubscriptionTier) => boolean;
}

export interface SettingsGroup {
  id: string;
  name: string;
  description: string;
  category: SettingsCategory;
  settings: Settings[];
  isCollapsible: boolean;
  isExpanded: boolean;
  // RBAC Integration
  requiredPermission?: string; // TODO: Replace with SettingsPermission type
  visibleToRoles?: string[];
  icon?: string;
  order?: number;
  subscriptionTier?: SubscriptionTier;
  isSystem?: boolean;
}

export interface SettingsTemplate {
  id: string;
  name: string;
  description: string;
  category: SettingsCategory;
  settings: Omit<Settings, 'id' | 'companyId'>[];
  isDefault: boolean;
  // RBAC Integration
  requiredPermission?: string; // TODO: Replace with SettingsPermission type
  applicableRoles?: string[];
  subscriptionTier?: SubscriptionTier;
  version?: string;
  isActive?: boolean;
}

export interface SettingsExport {
  companyId: string;
  exportedAt: Date;
  exportedBy: string;
  settings: Settings[];
  metadata: {
    version: string;
    totalSettings: number;
    categories: SettingsCategory[];
    subscriptionTier: SubscriptionTier;
  };
}

export interface SettingsImport {
  companyId: string;
  importedAt: Date;
  importedBy: string;
  settings: Settings[];
  templateId?: string;
  metadata: {
    version: string;
    totalSettings: number;
    categories: SettingsCategory[];
    conflicts: SettingsConflict[];
  };
}

export interface SettingsConflict {
  settingKey: string;
  existingValue: unknown;
  newValue: unknown;
  resolution: 'keep_existing' | 'use_new' | 'merge' | 'skip';
  resolvedBy?: string;
  resolvedAt?: Date;
}

export interface SettingsAuditLog {
  id: string;
  companyId: string;
  userId: string;
  action: 'create' | 'update' | 'delete' | 'import' | 'export' | 'reset';
  settingKey?: string;
  oldValue?: unknown;
  newValue?: unknown;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
}

export interface SettingsBackup {
  id: string;
  companyId: string;
  createdBy: string;
  createdAt: Date;
  settings: Settings[];
  version: string;
  description?: string;
  isEncrypted: boolean;
  encryptionLevel: 'basic' | 'standard' | 'high';
  metadata: {
    totalSettings: number;
    categories: SettingsCategory[];
    subscriptionTier: SubscriptionTier;
  };
}

// Settings Categories with RBAC mapping
export const SETTINGS_CATEGORIES = {
  COMPANY: 'company',
  SECURITY: 'security',
  NOTIFICATIONS: 'notifications',
  REGIONAL: 'regional',
  PRINTING: 'printing',
  EMAIL: 'email',
  PAYMENTS: 'payments',
  REPORTS: 'reports',
  THEME: 'theme',
  DATA: 'data',
  HELP: 'help',
  JOURNALS: 'journals',
  USER_MANAGEMENT: 'user_management',
  ROLE_MANAGEMENT: 'role_management',
  AUDIT_LOGS: 'audit_logs',
  INTEGRATIONS: 'integrations',
  WORKFLOWS: 'workflows',
  COMPLIANCE: 'compliance'
} as const;

// Settings Types with validation
export const SETTINGS_TYPES = {
  STRING: 'string',
  NUMBER: 'number',
  BOOLEAN: 'boolean',
  OBJECT: 'object',
  ARRAY: 'array'
} as const;

// Audit Levels
export const AUDIT_LEVELS = {
  NONE: 'none',
  BASIC: 'basic',
  DETAILED: 'detailed'
} as const;

// Encryption Levels
export const ENCRYPTION_LEVELS = {
  BASIC: 'basic',
  STANDARD: 'standard',
  HIGH: 'high'
} as const;

// Helper functions
export function isSettingsCategory(value: string): value is SettingsCategory {
  return Object.values(SETTINGS_CATEGORIES).includes(value as SettingsCategory);
}

export function isSettingsType(value: string): value is Settings['type'] {
  return Object.values(SETTINGS_TYPES).includes(value as Settings['type']);
}

export function isAuditLevel(value: string | undefined): value is Settings['auditLevel'] {
  if (value === undefined) return false;
  const auditLevels = Object.values(AUDIT_LEVELS) as Settings['auditLevel'][];
  return auditLevels.includes(value as Settings['auditLevel']);
}

export function isEncryptionLevel(value: string | undefined): value is Settings['encryptionLevel'] {
  if (value === undefined) return false;
  const encryptionLevels = Object.values(ENCRYPTION_LEVELS) as Settings['encryptionLevel'][];
  return encryptionLevels.includes(value as Settings['encryptionLevel']);
} 