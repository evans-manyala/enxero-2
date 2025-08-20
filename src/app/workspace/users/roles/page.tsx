"use client";

import React from 'react';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Shield, Settings, Activity } from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { RoleManager } from '@/components/user-management/RoleManager';

export default function RolesPage() {
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  
  // Check if user can access role management
  if (!hasPermission('read', 'management')) {
    return <AccessDenied message="You do not have permission to access role management" />;
  }
  
  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Roles Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage system roles and their permissions
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {hasPermission('read', 'management') && (
              <Badge variant="secondary">Can View</Badge>
            )}
            {hasPermission('create', 'management') && (
              <Badge variant="secondary">Can Create</Badge>
            )}
            {hasPermission('update', 'management') && (
              <Badge variant="secondary">Can Edit</Badge>
            )}
            {hasPermission('delete', 'management') && (
              <Badge variant="secondary">Can Delete</Badge>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Roles</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                System and custom roles
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Roles</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <p className="text-xs text-muted-foreground">
                Currently in use
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Changes</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Role updates today
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Role Manager Section */}
        {hasPermission('read', 'management') && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    System Roles
                  </CardTitle>
                  <CardDescription>
                    View and manage all system roles and their associated permissions
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  {hasPermission('read', 'management') && (
                    <Badge variant="secondary">Can View</Badge>
                  )}
                  {hasPermission('create', 'management') && (
                    <Badge variant="secondary">Can Create</Badge>
                  )}
                  {hasPermission('update', 'management') && (
                    <Badge variant="secondary">Can Edit</Badge>
                  )}
                  {hasPermission('delete', 'management') && (
                    <Badge variant="secondary">Can Delete</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <RoleManager />
            </CardContent>
          </Card>
        )}

        {/* No Access Message */}
        {!hasPermission('read', 'management') && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-muted-foreground">
                <Shield className="h-5 w-5 mr-2" />
                No Access
              </CardTitle>
              <CardDescription>
                You don't have permission to view role management.
                Contact your administrator for access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Role management allows administrators to create, edit, and manage roles and their associated permissions in the system.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
