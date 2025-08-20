"use client";

import { useAuth } from '@/context/auth-context-unified';
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { clientAuthUtils } from "@/lib/auth-utils";

export function ProtectedRoute({
  children,
  requiredPermissions = [],
  fallback = null,
}: {
  children: React.ReactNode;
  requiredPermissions?: string[];
  fallback?: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated using auth utils as backup
    const isAuthenticated = clientAuthUtils.isAuthenticated();
    
    if (!isLoading && !user && !isAuthenticated) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return fallback || <div>Loading...</div>;
  }

  // Check if user exists (either from context or auth utils)
  const currentUser = user || clientAuthUtils.getUserData();
  if (!currentUser) {
    return fallback || <div>Access Denied</div>;
  }

  // Check permissions if required
  if (requiredPermissions.length > 0) {
    const userPermissions = currentUser.permissions || [];
    const hasRequiredPermission = requiredPermissions.some((perm) =>
      userPermissions.includes(perm)
    );

    if (!hasRequiredPermission) {
      return fallback || <div>Access Denied - Insufficient Permissions</div>;
    }
  }

  return <>{children}</>;
}

/**
 * Higher-order component for protecting pages
 */
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  requiredPermissions: string[] = []
) {
  return function AuthenticatedComponent(props: P) {
    return (
      <ProtectedRoute requiredPermissions={requiredPermissions}>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}

/**
 * Hook for checking permissions
 */
export function usePermissions() {
  const { user } = useAuth();
  const currentUser = user || clientAuthUtils.getUserData();

  return {
    hasPermission: (permission: string) => {
      const userPermissions = currentUser?.permissions || [];
      return userPermissions.includes(permission);
    },
    hasAnyPermission: (permissions: string[]) => {
      const userPermissions = currentUser?.permissions || [];
      return permissions.some((perm) => userPermissions.includes(perm));
    },
    hasAllPermissions: (permissions: string[]) => {
      const userPermissions = currentUser?.permissions || [];
      return permissions.every((perm) => userPermissions.includes(perm));
    },
    userPermissions: currentUser?.permissions || [],
  };
} 