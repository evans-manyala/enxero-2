// Unified RBAC Types
// Consolidates all role and permission-related types from rbac/roles.ts, rbac/permissions.ts, etc.

import { BaseEntity } from '@/types/core/base';


// Core Role Interface
export interface RBACRole extends BaseEntity {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isSystem: boolean;
  isActive: boolean;
  priority: number;
  subscriptionTier?: string;
  requiresMfa?: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Extended Permission Action Types
export type ExtendedPermissionAction = 
  | 'create' | 'read' | 'update' | 'delete'
  | 'approve' | 'reject' | 'publish' | 'unpublish'
  | 'export' | 'import' | 'backup' | 'restore'
  | 'configure' | 'monitor' | 'audit' | 'admin'
  | 'manage' | 'view' | 'edit' | 'assign'
  | 'revoke' | 'grant' | 'deny' | 'suspend'
  | 'activate' | 'deactivate' | 'archive' | 'restore'
  | 'super_admin';

// Permission Resource Types
export type PermissionResource = 
  | 'users' | 'roles' | 'permissions' | 'settings'
  | 'properties' | 'tenants' | 'units' | 'residents'
  | 'blocks' | 'visitors' | 'passes' | 'incidents'
  | 'patrols' | 'routes' | 'checkpoints' | 'reports'
  | 'analytics' | 'billing' | 'subscriptions' | 'payments'
  | 'notifications' | 'audit' | 'logs' | 'system'
  | 'documentation' | 'templates' | 'backups' | 'imports'
  | 'exports' | 'integrations' | 'api' | 'webhooks';

// Core Permission Interface
export interface RBACPermission extends BaseEntity {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  moduleId: string;
  isSystem: boolean;
  isActive: boolean;
  timeLimit?: number; // Time limit in seconds
  dataScope?: 'own' | 'team' | 'company' | 'all';
  restrictions?: {
    timeRestrictions?: {
      startTime?: string;
      endTime?: string;
      daysOfWeek?: number[];
    };
    locationRestrictions?: {
      allowedLocations?: string[];
      excludedLocations?: string[];
    };
    deviceRestrictions?: {
      allowedDevices?: string[];
      excludedDevices?: string[];
    };
    ipRestrictions?: {
      allowedIPs?: string[];
      excludedIPs?: string[];
    };
  };
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Role Hierarchy
export interface RoleHierarchy {
  id: string;
  parentRoleId: string;
  childRoleId: string;
  inheritanceType: 'explicit' | 'implicit';
  isActive: boolean;
  createdAt: Date;
  metadata?: Record<string, unknown>;
}

// Temporary Role
export interface TemporaryRole {
  id: string;
  userId: string;
  roleId: string;
  assignedBy: string;
  assignedAt: Date;
  expiresAt: Date;
  reason?: string;
  isActive: boolean;
  metadata?: Record<string, unknown>;
}

// User Role Assignment
export interface UserRoleAssignment {
  id: string;
  userId: string;
  roleId: string;
  roleName: string;
  assignedBy: string;
  assignedAt: Date;
  expiresAt?: Date;
  isActive: boolean;
  module?: {
    id: string;
    name: string;
  };
  reason?: string;
  metadata?: Record<string, unknown>;
}

// Permission Check Result
export interface PermissionCheckResult {
  hasPermission: boolean;
  granted: boolean;
  reason?: string;
  permission?: RBACPermission;
  dataScope?: 'own' | 'team' | 'company' | 'all';
  restrictions?: RBACPermission['restrictions'];
  timeLimit?: number;
  metadata?: Record<string, unknown>;
  timestamp: Date;
}

// Batch Permission Operations
export interface BatchPermissionCheck {
  userId: string;
  action: ExtendedPermissionAction;
  permissions: string[];
  resource?: PermissionResource;
  moduleId?: string;
  dataScope?: 'own' | 'team' | 'company' | 'all';
}

export interface BatchPermissionResult {
  userId: string;
  results: {
    permission: string;
    granted: boolean;
    reason?: string;
  }[];
  timestamp: Date;
}

// Role Assignment Request
export interface RoleAssignmentRequest {
  userId: string;
  roleId: string;
  assignedBy: string;
  expiresAt?: Date;
  reason?: string;
  metadata?: Record<string, unknown>;
}

// Role Revocation Request
export interface RoleRevocationRequest {
  userId: string;
  roleId: string;
  revokedBy: string;
  reason?: string;
  effectiveDate?: Date;
}

// Role Search
export interface RoleSearchParams {
  query?: string;
  isSystem?: boolean;
  isActive?: boolean;
  moduleId?: string;
  sortBy?: 'name' | 'createdAt' | 'updatedAt' | 'priority';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface RoleSearchResult {
  roles: RBACRole[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Permission Search
export interface PermissionSearchParams {
  query?: string;
  resource?: string;
  action?: string;
  moduleId?: string;
  isSystem?: boolean;
  isActive?: boolean;
  sortBy?: 'name' | 'resource' | 'action' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PermissionSearchResult {
  permissions: RBACPermission[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Settings Roles
export interface SettingsRole {
  id: string;
  name: string;
  description: string;
  permissions: SettingsPermission[];
  isSystem: boolean;
  isActive: boolean;
  priority: number;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Settings Permissions
export interface SettingsPermission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  moduleId: string;
  isSystem: boolean;
  isActive: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Role Permissions
export interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  grantedAt: Date;
  grantedBy: string;
  expiresAt?: Date;
  isActive: boolean;
  metadata?: Record<string, unknown>;
}

// Permission Groups
export interface PermissionGroup {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isSystem: boolean;
  isActive: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Audit Logs
export interface PermissionAuditLog {
  id: string;
  userId: string;
  companyId: string;
  action: 'check' | 'grant' | 'revoke' | 'deny';
  resource: string;
  moduleId?: string;
  success: boolean;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  errorMessage?: string;
  metadata?: Record<string, unknown>;
}

export interface RoleAuditLog {
  id: string;
  userId: string;
  companyId: string;
  action: 'assign' | 'revoke' | 'update' | 'create' | 'delete';
  roleId: string;
  roleName: string;
  targetUserId?: string;
  success: boolean;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  errorMessage?: string;
  metadata?: Record<string, unknown>;
}

// Service Types
export interface RBACServiceConfig {
  enableCaching: boolean;
  cacheTimeout: number;
  enableAudit: boolean;
  enableBatchOperations: boolean;
  maxBatchSize: number;
  enableHierarchy: boolean;
  enableTemporaryRoles: boolean;
  enablePermissionGroups: boolean;
}

// Performance Metrics
export interface RBACPerformanceMetrics {
  permissionChecks: number;
  roleAssignments: number;
  cacheHits: number;
  cacheMisses: number;
  averageResponseTime: number;
  totalRequests: number;
  failedRequests: number;
  lastReset: Date;
}

// Security Metrics
export interface RBACSecurityMetrics {
  failedPermissionChecks: number;
  failedRoleAssignments: number;
  suspiciousActivities: number;
  blockedRequests: number;
  lastSecurityAlert: Date | null;
  highRiskUsers: string[];
  unusualPatterns: {
    type: string;
    count: number;
    lastOccurrence: Date;
  }[];
}

// Bulk Operations
export interface RBACBulkOperation {
  operation: 'assignRole' | 'revokeRole' | 'grantPermission' | 'revokePermission';
  targetIds: string[];
  roleId?: string;
  permissionId?: string;
  performedBy: string;
  reason?: string;
  effectiveDate?: Date;
  metadata?: Record<string, unknown>;
}

// Import/Export
export interface RBACImportData {
  roles: {
    name: string;
    description: string;
    permissions: string[];
    isSystem: boolean;
    priority: number;
  }[];
  permissions: {
    name: string;
    description: string;
    resource: string;
    action: string;
    moduleId: string;
    isSystem: boolean;
  }[];
  roleAssignments: {
    userId: string;
    roleName: string;
    assignedBy: string;
    expiresAt?: Date;
  }[];
}

export interface RBACExportData {
  roles: RBACRole[];
  permissions: RBACPermission[];
  roleAssignments: UserRoleAssignment[];
  roleHierarchy: RoleHierarchy[];
  temporaryRoles: TemporaryRole[];
  auditLogs: (PermissionAuditLog | RoleAuditLog)[];
  metadata: {
    exportDate: Date;
    exportedBy: string;
    version: string;
    totalRecords: number;
  };
} 