import { useRouter } from 'next/navigation';
import { useFrontendRBACStore } from '@/store/frontend-rbac-store';
import { useEffect } from 'react';

interface RouteGuardProps {
  children: React.ReactNode;
  requiredPermission?: string;
  requiredRole?: string;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

export function FrontendRouteGuard({ 
  children, 
  requiredPermission, 
  requiredRole, 
  redirectTo = '/workspace/dashboard',
  fallback = <div>Loading...</div>
}: RouteGuardProps) {
  const { user, hasPermission, hasRole, isLoading } = useFrontendRBACStore();
  const router = useRouter();
  
  useEffect(() => {
    // Don't redirect while loading
    if (isLoading) return;
    
    // Redirect to login if no user
    if (!user) {
      router.push('/login');
      return;
    }
    
    // Check permission requirement
    if (requiredPermission && !hasPermission(requiredPermission)) {
      router.push(redirectTo);
      return;
    }
    
    // Check role requirement
    if (requiredRole && !hasRole(requiredRole)) {
      router.push(redirectTo);
      return;
    }
  }, [user, requiredPermission, requiredRole, redirectTo, router, hasPermission, hasRole, isLoading]);
  
  // Show fallback while loading or if no user
  if (isLoading || !user) {
    return <>{fallback}</>;
  }
  
  // Check if user meets requirements
  const hasRequiredPermission = !requiredPermission || hasPermission(requiredPermission);
  const hasRequiredRole = !requiredRole || hasRole(requiredRole);
  
  if (!hasRequiredPermission || !hasRequiredRole) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
} 