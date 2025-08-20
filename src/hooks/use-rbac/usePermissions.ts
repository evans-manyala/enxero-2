import { useFrontendRBACStore } from '@/store/frontend-rbac-store';

export interface UsePermissionsReturn {
  // Permission checking
  hasPermission: (action: string, resource?: string) => boolean;
  hasRole: (role: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
  
  // User info
  user: {
    id: string;
    role: string;
    permissions: string[];
    companyId: string;
    name?: string;
    email?: string;
  } | null;
  
  // System access
  canAccessManagement: boolean;
  canManageAllCompanies: boolean;
  canManageUsers: boolean;
  canViewAnalytics: boolean;
  canManageTickets: boolean;
  canViewReports: boolean;
  canManageSettings: boolean;
  
  // Loading states
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: { id: string; role: string; permissions: string[]; companyId: string; name?: string; email?: string }) => void;
  clearUser: () => void;
}

export function usePermissions(_params?: { userId?: string; companyId?: string }): UsePermissionsReturn {
  const { 
    user, 
    hasPermission: originalHasPermission, 
    hasRole, 
    hasAnyPermission, 
    hasAllPermissions,
    isLoading, 
    error,
    setUser,
    clearUser
  } = useFrontendRBACStore();
  
  // Create a new hasPermission function that handles both formats
  const hasPermission = (action: string, resource?: string): boolean => {
    if (resource) {
      // Format: hasPermission('read', 'management') -> check for 'read:management'
      return originalHasPermission(`${action}:${resource}`);
    } else {
      // Format: hasPermission('read:management') -> check directly
      return originalHasPermission(action);
    }
  };
  
  // Computed system access properties
  const canAccessManagement = hasPermission('admin', 'system');
  const canManageAllCompanies = hasRole('super_admin');
  const canManageUsers = hasPermission('manage', 'users');
  const canViewAnalytics = hasPermission('view', 'analytics');
  const canManageTickets = hasPermission('manage', 'tickets');
  const canViewReports = hasPermission('view', 'reports');
  const canManageSettings = hasPermission('manage', 'settings');
  
  return {
    user,
    hasPermission,
    hasRole,
    hasAnyPermission,
    hasAllPermissions,
    canAccessManagement,
    canManageAllCompanies,
    canManageUsers,
    canViewAnalytics,
    canManageTickets,
    canViewReports,
    canManageSettings,
    isLoading,
    error,
    setUser,
    clearUser
  };
} 