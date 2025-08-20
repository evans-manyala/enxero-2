import React from 'react';
import { FrontendPermissionGate } from './FrontendPermissionGate';

interface PermissionGateProps {
  children: React.ReactNode;
  permission?: string;
  role?: string;
  permissions?: string[];
  roles?: string[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
}

export function PermissionGate(props: PermissionGateProps) {
  return <FrontendPermissionGate {...props} />;
} 