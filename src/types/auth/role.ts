import { BaseEntity } from '../core';
import { SubscriptionTier } from '../core/enums';

export interface Role extends BaseEntity {
  name: string;
  description: string;
  permissions: Permission[];
  subscriptionTier: SubscriptionTier;
  isSystemRole: boolean;
  canManageUsers: boolean;
  canManageProperties: boolean;
  canViewReports: boolean;
  canManageBilling: boolean;
  // Additional permissions
  canManageTenants: boolean;
  canManageWorkers: boolean;
  canManageVisitors: boolean;
  canManageMaintenance: boolean;
  canManageForms: boolean;
  canDesignReports: boolean;
  canDesignDashboards: boolean;
  canManageSettings: boolean;
}

export interface Permission extends BaseEntity {
  resource: string; // 'property', 'tenant', 'report', 'billing', etc.
  action: string;   // 'create', 'read', 'update', 'delete', 'export'
  conditions?: Record<string, unknown>; // Additional conditions
  subscriptionTier: SubscriptionTier; // Minimum tier required
  description?: string;
  isActive: boolean;
}

export interface RolePermission {
  roleId: string;
  permissionId: string;
  granted: boolean;
  conditions?: Record<string, unknown>;
}

export interface PermissionGroup {
  name: string;
  description: string;
  permissions: Permission[];
  isActive: boolean;
} 