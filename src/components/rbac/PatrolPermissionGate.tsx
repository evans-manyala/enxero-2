"use client";

import { ReactNode } from "react";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { AccessDenied } from "@/components/ui/access-denied";
import { useAuth } from '@/context/auth-context-unified';

export interface PatrolPermissionGateProps {
  children: ReactNode;
  permission: string;
  fallback?: ReactNode;
  customMessage?: string;
  customTitle?: string;
  customDescription?: string;
  variant?: 'default' | 'patrol' | 'critical';
}

export function PatrolPermissionGate({ 
  children, 
  permission, 
  fallback,
  customMessage,
  customTitle,
  customDescription,
  variant = 'patrol'
}: PatrolPermissionGateProps) {
  const { hasPermission } = usePermissions();
  const { user } = useAuth();
  
  if (!hasPermission(permission)) {
    if (fallback) {
      return <>{fallback}</>;
    }
    
    // Generate context-aware messages based on permission
    const getPermissionContext = () => {
      if (permission.includes('dashboard')) {
        return {
          title: "Patrol Dashboard Access Denied",
          description: "You need supervisor or manager permissions to view the patrol dashboard.",
          message: "Dashboard access requires elevated permissions for security monitoring."
        };
      }
      if (permission.includes('checkpoints')) {
        return {
          title: "Checkpoint Management Access Denied",
          description: "Only supervisors can create and manage patrol checkpoints.",
          message: "Checkpoint management is restricted to supervisory roles."
        };
      }
      if (permission.includes('routes')) {
        return {
          title: "Route Management Access Denied",
          description: "Route planning and assignment requires supervisor permissions.",
          message: "Route management is limited to supervisory roles."
        };
      }
      if (permission.includes('analytics')) {
        return {
          title: "Analytics Access Denied",
          description: "Performance analytics are available to managers and administrators only.",
          message: "Analytics access is restricted to management roles."
        };
      }
      if (permission.includes('reports')) {
        return {
          title: "Reports Access Denied",
          description: "Comprehensive reports require supervisor or manager permissions.",
          message: "Report access is limited to supervisory and management roles."
        };
      }
      if (permission.includes('incidents')) {
        return {
          title: "Incident Management Access Denied",
          description: "Incident reporting and management requires appropriate permissions.",
          message: "Incident management access is restricted based on role."
        };
      }
      
      return {
        title: "Patrol Access Denied",
        description: "You don't have the required permissions to access this patrol feature.",
        message: `Permission required: ${permission}`
      };
    };

    const context = getPermissionContext();
    
    return (
      <AccessDenied
        title={customTitle || context.title}
        description={customDescription || context.description}
        message={customMessage || context.message}
        permission={permission}
        role={user?.role}
        variant={variant}
        showBackButton={true}
        showRequestAccess={true}
        showContactAdmin={true}
      />
    );
  }
  
  return <>{children}</>;
} 