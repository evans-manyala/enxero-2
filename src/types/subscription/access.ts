import { User } from '../auth/unifiedUser';
import { Role } from '../auth/role';
import { Permission } from '../auth/role';
import { OrganizationSubscription } from './plan';

export interface AccessControl {
  userId: string;
  organizationId: string;
  subscription: OrganizationSubscription;
  userRole: Role;
  effectivePermissions: Permission[];
  featureAccess: Record<string, boolean>;
  limits: {
    canCreateProperty: boolean;
    canCreateTenant: boolean;
    canViewReports: boolean;
    canExportData: boolean;
    canManageUsers: boolean;
    canManageBilling: boolean;
    canDesignReports: boolean;
    canDesignDashboards: boolean;
    canManageForms: boolean;
    canManageWorkers: boolean;
    canManageVisitors: boolean;
    canManageMaintenance: boolean;
  };
}

export interface FeatureGate {
  feature: string;
  check: (user: User, subscription: OrganizationSubscription) => boolean;
  fallback?: () => void;
  upgradePrompt?: string;
}

export interface AccessControlMatrix {
  role: string;
  subscriptionTier: string;
  permissions: Record<string, boolean>;
  limits: Record<string, number>;
}

export interface AccessAuditLog {
  id: string;
  userId: string;
  organizationId: string;
  action: string;
  resource: string;
  resourceId?: string;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  success: boolean;
  reason?: string;
}

export interface AccessRequest {
  id: string;
  userId: string;
  organizationId: string;
  requestedPermission: string;
  requestedResource: string;
  reason: string;
  status: 'pending' | 'approved' | 'denied';
  requestedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  reviewNotes?: string;
} 