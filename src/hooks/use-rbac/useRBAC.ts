import { usePermissions, UsePermissionsReturn } from './usePermissions';
import { useRoleManagement, UseRoleManagementReturn } from './useRoleManagement';
import { useAudit, UseAuditReturn } from './useAudit';

export interface UseRBACOptions {
  userId: string;
  companyId: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
  enableCaching?: boolean;
  enableAudit?: boolean;
  enableRoleManagement?: boolean;
}

export interface UseRBACReturn {
  // Permission functionality
  permissions: UsePermissionsReturn;
  
  // Role management functionality
  roles: UseRoleManagementReturn;
  
  // Audit functionality
  audit: UseAuditReturn;
  
  // Combined convenience methods
  hasPermission: UsePermissionsReturn['hasPermission'];
  hasAnyPermission: UsePermissionsReturn['hasAnyPermission'];
  hasAllPermissions: UsePermissionsReturn['hasAllPermissions'];
  
  assignRole: UseRoleManagementReturn['assignRole'];
  revokeRole: UseRoleManagementReturn['revokeRole'];
  
  logPermissionCheck: UseAuditReturn['logPermissionCheck'];
  logRoleAssignment: UseAuditReturn['logRoleAssignment'];
  
  // Combined loading states
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  
  // Combined actions
  refreshAll: () => Promise<void>;
  clearAll: () => void;
}

export function useRBAC({
  userId, companyId, autoRefresh = true, refreshInterval = 5 * 60 * 1000,
  enableCaching = true, enableAudit: _enableAudit = true, enableRoleManagement: _enableRoleManagement = true, ...options
}: UseRBACOptions): UseRBACReturn {
  // Initialize permission hook
  const permissions = usePermissions({
    userId,
    companyId
  });

  // Initialize role management hook
  const roles = useRoleManagement({
    companyId,
    userId,
    autoRefresh,
    refreshInterval,
    enableCaching,
    ...options
  });

  // Initialize audit hook
  const audit = useAudit({
    companyId,
    userId,
    autoRefresh: false, // Audit doesn't need auto-refresh by default
    refreshInterval: 30 * 60 * 1000, // 30 minutes
    ...options
  });

  // Combined loading states
  const isLoading = permissions.isLoading || roles.isLoading || audit.isLoading;
  const isRefreshing = roles.isRefreshing || audit.isRefreshing;
  const error = permissions.error || roles.error || audit.error;

  // Combined refresh function
  const refreshAll = async () => {
    await Promise.all([
      roles.refreshRoles(),
      audit.refreshAuditData()
    ]);
  };

  // Combined clear function
  const clearAll = () => {
    permissions.clearUser();
    roles.clearRoles();
    audit.clearAuditData();
  };

  return {
    // Individual hooks
    permissions,
    roles,
    audit,
    
    // Convenience methods
    hasPermission: permissions.hasPermission,
    hasAnyPermission: permissions.hasAnyPermission,
    hasAllPermissions: permissions.hasAllPermissions,
    
    assignRole: roles.assignRole,
    revokeRole: roles.revokeRole,
    
    logPermissionCheck: audit.logPermissionCheck,
    logRoleAssignment: audit.logRoleAssignment,
    
    // Combined states
    isLoading,
    isRefreshing,
    error,
    
    // Combined actions
    refreshAll,
    clearAll
  };
} 