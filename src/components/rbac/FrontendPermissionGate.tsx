import { useFrontendRBACStore } from '@/store/frontend-rbac-store';

interface PermissionGateProps {
  children: React.ReactNode;
  permission?: string;
  role?: string;
  permissions?: string[];
  roles?: string[];
  requireAll?: boolean; // If true, requires all permissions/roles. If false, requires any.
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
}

export function FrontendPermissionGate({ 
  children, 
  permission, 
  role, 
  permissions = [],
  roles = [],
  requireAll = false,
  fallback = null,
  loadingFallback = <div>Loading...</div>
}: PermissionGateProps) {
  const { user, hasPermission, hasRole, isLoading } = useFrontendRBACStore();
  
  // Show loading fallback while loading
  if (isLoading) {
    return <>{loadingFallback}</>;
  }
  
  // Show fallback if no user
  if (!user) {
    return <>{fallback}</>;
  }
  
  // Check single permission
  if (permission && !hasPermission(permission)) {
    return <>{fallback}</>;
  }
  
  // Check single role
  if (role && !hasRole(role)) {
    return <>{fallback}</>;
  }
  
  // Check multiple permissions
  if (permissions.length > 0) {
    const hasPermissions = requireAll 
      ? hasAllPermissions(permissions)
      : hasAnyPermission(permissions);
    
    if (!hasPermissions) {
      return <>{fallback}</>;
    }
  }
  
  // Check multiple roles
  if (roles.length > 0) {
    const hasRoles = requireAll
      ? roles.every(role => hasRole(role))
      : roles.some(role => hasRole(role));
    
    if (!hasRoles) {
      return <>{fallback}</>;
    }
  }
  
  return <>{children}</>;
}

// Helper function to check if user has all permissions
function hasAllPermissions(permissions: string[]): boolean {
  const { hasPermission } = useFrontendRBACStore.getState();
  return permissions.every(permission => hasPermission(permission));
}

// Helper function to check if user has any permissions
function hasAnyPermission(permissions: string[]): boolean {
  const { hasPermission } = useFrontendRBACStore.getState();
  return permissions.some(permission => hasPermission(permission));
} 