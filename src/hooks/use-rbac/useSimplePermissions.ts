import { useFrontendRBACStore } from '@/store/frontend-rbac-store';

export interface UseSimplePermissionsReturn {
  // User info
  user: {
    id: string;
    role: string;
    permissions: string[];
    companyId: string;
    name?: string;
    email?: string;
  } | null;
  
  // Permission checking
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
  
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

export function useSimplePermissions(): UseSimplePermissionsReturn {
  const { 
    user, 
    hasPermission, 
    hasRole, 
    hasAnyPermission, 
    hasAllPermissions,
    isLoading, 
    error,
    setUser,
    clearUser
  } = useFrontendRBACStore();
  
  // Computed system access properties
  const canAccessManagement = hasPermission('admin:system');
  const canManageAllCompanies = hasRole('super_admin');
  const canManageUsers = hasPermission('manage:users');
  const canViewAnalytics = hasPermission('view:analytics');
  const canManageTickets = hasPermission('manage:tickets');
  const canViewReports = hasPermission('view:reports');
  const canManageSettings = hasPermission('manage:settings');
  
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