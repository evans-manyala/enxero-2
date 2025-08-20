"use client";

import React from 'react';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Settings, Shield, Activity } from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { PermissionMatrix } from '@/components/user-management/PermissionMatrix';

export default function PermissionsPage() {
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  
  // Check if user can access permission management
  if (!hasPermission('read', 'management')) {
    return <AccessDenied message="You do not have permission to access permission management" />;
  }
  
  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Permissions Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Visual permission management for roles and users
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {hasPermission('read', 'management') && (
              <Badge variant="secondary">Can View</Badge>
            )}
            {hasPermission('update', 'management') && (
              <Badge variant="secondary">Can Edit</Badge>
            )}
            {hasPermission('admin', 'management') && (
              <Badge variant="secondary">Can Admin</Badge>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Permissions</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">
                Across all resources
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Roles</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                With assigned permissions
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Changes</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                Permission updates today
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Permission Matrix Section */}
        {hasPermission('admin', 'management') && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Permission Matrix
                  </CardTitle>
                  <CardDescription>
                    Visual permission management for roles and users. Select a role to view its permissions or view all roles at once.
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  {hasPermission('read', 'management') && (
                    <Badge variant="secondary">Can View</Badge>
                  )}
                  {hasPermission('update', 'management') && (
                    <Badge variant="secondary">Can Edit</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <PermissionMatrix />
            </CardContent>
          </Card>
        )}

        {/* No Access Message */}
        {!hasPermission('admin', 'management') && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-muted-foreground">
                <Shield className="h-5 w-5 mr-2" />
                No Access
              </CardTitle>
              <CardDescription>
                You don't have permission to view the permission matrix.
                Contact your administrator for access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                The permission matrix allows administrators to visually manage and assign permissions to different roles in the system.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
