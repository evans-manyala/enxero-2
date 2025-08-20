'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Shield, Activity } from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { UserList } from '@/components/user-management/UserList';
import { AuditLogs } from '@/components/user-management/AuditLogs';

export default function UsersPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [activeTab, setActiveTab] = useState('users');
  
  // Check if user can access user management
  if (!hasPermission('read', 'management')) {
    return <AccessDenied message="You do not have permission to access user management" />;
  }
  
  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">User Management</h1>
            <p className="text-muted-foreground">
              Manage users, roles, and permissions for your organization
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Roles</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                +2 new roles this month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">
                Actions in last 24 hours
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Users</span>
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span>Audit Logs</span>
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            {hasPermission('read', 'management') ? (
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle className="flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Users
                    </CardTitle>
                    <CardDescription>
                      View and manage all users in your organization
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <UserList />
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-muted-foreground">
                    <Shield className="h-5 w-5 mr-2" />
                    No Access
                  </CardTitle>
                  <CardDescription>
                    You don't have permission to view users.
                    Contact your administrator for access.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    onClick={() => router.push('/workspace/settings/security')}
                  >
                    Request Access
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-6">
            {hasPermission('read', 'management') ? (
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle className="flex items-center">
                      <Activity className="h-5 w-5 mr-2" />
                      Audit Logs
                    </CardTitle>
                    <CardDescription>
                      Track all user management activities and system events
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <AuditLogs />
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-muted-foreground">
                    <Shield className="h-5 w-5 mr-2" />
                    No Access
                  </CardTitle>
                  <CardDescription>
                    You don't have permission to view audit logs.
                    Contact your administrator for access.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    onClick={() => router.push('/workspace/settings/security')}
                  >
                    Request Access
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* No Access Message - Fallback */}
        {!hasPermission('read', 'management') && 
         !hasPermission('manage', 'management') && 
         !hasPermission('admin', 'management') && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-muted-foreground">
                <Shield className="h-5 w-5 mr-2" />
                No Access
              </CardTitle>
              <CardDescription>
                You don't have permission to view any user management sections.
                Contact your administrator for access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                onClick={() => router.push('/workspace/settings/security')}
              >
                Request Access
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
} 