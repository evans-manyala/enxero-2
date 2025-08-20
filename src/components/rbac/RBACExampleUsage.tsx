import React, { useState } from 'react';
import { PermissionGate, RoleManager, PermissionMatrix } from './index';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

interface RBACExampleUsageProps {
  userId: string;
  companyId: string;
  className?: string;
}

export const RBACExampleUsage: React.FC<RBACExampleUsageProps> = ({
  userId,
  companyId,
  className
}) => {
  const [activeTab, setActiveTab] = useState('permissions');

  return (
    <div className={`space-y-6 ${className || ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">RBAC Management</h1>
          <p className="text-muted-foreground">
            Manage roles, permissions, and access control for your organization
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline">User ID: {userId}</Badge>
          <Badge variant="outline">Company: {companyId}</Badge>
        </div>
      </div>

      <Alert>
        <AlertDescription>
          This is a comprehensive example of all RBAC components. Use this as a reference for implementing RBAC in your application.
        </AlertDescription>
      </Alert>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="permissions">Permission Gates</TabsTrigger>
          <TabsTrigger value="roles">Role Management</TabsTrigger>
          <TabsTrigger value="matrix">Permission Matrix</TabsTrigger>
          <TabsTrigger value="advanced">Advanced Usage</TabsTrigger>
        </TabsList>

        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Permission Gate Examples</CardTitle>
              <CardDescription>
                Examples of how to use PermissionGate for conditional rendering
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Example 1: Basic Permission Gate */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Permission Check</h3>
                <PermissionGate permission="create:properties">
                  <Button>Create New Property</Button>
                </PermissionGate>
              </div>

              <Separator />

              {/* Example 2: Permission Gate with Fallback */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Permission Gate with Custom Fallback</h3>
                <PermissionGate 
                  permission="admin:billing" 
                  fallback={
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        You need billing admin permissions to access this feature.
                      </p>
                    </div>
                  }
                >
                  <Button variant="destructive">Delete Billing Records</Button>
                </PermissionGate>
              </div>

              <Separator />

              {/* Example 3: Permission Gate with Callback */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Permission Gate with Callback</h3>
                <PermissionGate 
                  permission="read:reports" 
                  fallback={
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        You need reports read permissions to access this feature.
                      </p>
                    </div>
                  }
                >
                  <Button variant="outline">View Reports</Button>
                </PermissionGate>
              </div>

              <Separator />

              {/* Example 4: Multiple Permission Check */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Multiple Permission Check</h3>
                <PermissionGate permission="manage:users">
                  <div className="space-y-2">
                    <PermissionGate permission="create:users">
                      <Button size="sm">Add User</Button>
                    </PermissionGate>
                    <PermissionGate permission="update:users">
                      <Button size="sm" variant="outline">Edit Users</Button>
                    </PermissionGate>
                    <PermissionGate permission="delete:users">
                      <Button size="sm" variant="destructive">Delete Users</Button>
                    </PermissionGate>
                  </div>
                </PermissionGate>
              </div>

              <Separator />

              {/* Example 5: Data Scope Examples */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Data Scope Examples</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">View Own Data</h4>
                    <PermissionGate permission="read:properties">
                      <Button size="sm" variant="outline">View My Properties</Button>
                    </PermissionGate>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">View All Data</h4>
                    <PermissionGate permission="read:properties">
                      <Button size="sm" variant="outline">View All Properties</Button>
                    </PermissionGate>
                  </div>
                </div>
              </div>

            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Role Management</CardTitle>
              <CardDescription>
                Manage user roles and permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RoleManager
                userId={userId}
                companyId={companyId}
                onRoleChange={() => {
                  console.log('Roles updated');
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matrix" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>
                Visual management of permissions across roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PermissionMatrix
                userId={userId}
                companyId={companyId}
                onPermissionChange={() => {
                  console.log('Permissions updated');
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Usage Examples</CardTitle>
              <CardDescription>
                Advanced patterns and real-world usage examples
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* HOC Examples */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Higher-Order Components</h3>
                                 <div className="space-y-2">
                   <AdminOnlyButton onClick={() => console.log('Admin action')} />
                   <p className="text-sm text-muted-foreground">
                     This button is wrapped with permission checks using the PermissionGate component
                   </p>
                 </div>
              </div>

              <Separator />

              {/* Hook Examples */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Custom Hook Usage</h3>
                <PermissionStatus />
              </div>

              <Separator />

              {/* Real-world Examples */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Real-world Integration Examples</h3>
                
                {/* Navigation Example */}
                <div className="space-y-2">
                  <h4 className="font-medium">Navigation Menu</h4>
                                     <div className="flex space-x-2">
                     <PermissionGate permission="read:properties">
                       <Button size="sm" variant="ghost">Properties</Button>
                     </PermissionGate>
                     <PermissionGate permission="read:tenants">
                       <Button size="sm" variant="ghost">Tenants</Button>
                     </PermissionGate>
                     <PermissionGate permission="read:workers">
                       <Button size="sm" variant="ghost">Workers</Button>
                     </PermissionGate>
                     <PermissionGate permission="admin:system">
                       <Button size="sm" variant="ghost">Admin</Button>
                     </PermissionGate>
                   </div>
                </div>

                {/* Dashboard Widgets */}
                <div className="space-y-2">
                  <h4 className="font-medium">Dashboard Widgets</h4>
                                     <div className="grid grid-cols-2 gap-4">
                     <PermissionGate permission="read:analytics">
                       <Card>
                         <CardHeader>
                           <CardTitle className="text-sm">Analytics</CardTitle>
                         </CardHeader>
                         <CardContent>
                           <p className="text-xs text-muted-foreground">Analytics widget content</p>
                         </CardContent>
                       </Card>
                     </PermissionGate>
                     <PermissionGate permission="read:reports">
                       <Card>
                         <CardHeader>
                           <CardTitle className="text-sm">Reports</CardTitle>
                         </CardHeader>
                         <CardContent>
                           <p className="text-xs text-muted-foreground">Reports widget content</p>
                         </CardContent>
                       </Card>
                     </PermissionGate>
                   </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <h4 className="font-medium">Action Buttons</h4>
                                     <div className="flex space-x-2">
                     <PermissionGate permission="create:properties">
                       <Button size="sm">+ Add Property</Button>
                     </PermissionGate>
                     <PermissionGate permission="export:properties">
                       <Button size="sm" variant="outline">Export</Button>
                     </PermissionGate>
                     <PermissionGate permission="bulk_update:properties">
                       <Button size="sm" variant="outline">Bulk Edit</Button>
                     </PermissionGate>
                   </div>
                </div>
              </div>

            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Example of using PermissionGate for admin-only button
const AdminOnlyButton = ({ onClick }: { onClick: () => void }) => (
  <PermissionGate permission="admin:system">
    <Button onClick={onClick} variant="destructive">
      Admin Action
    </Button>
  </PermissionGate>
);

// Example of using PermissionGate for permission status
export const PermissionStatus: React.FC = () => {
  return (
    <div className="space-y-2">
      <h4 className="font-medium">Current Permissions</h4>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex items-center justify-between">
          <span>Create Properties:</span>
          <PermissionGate permission="create:properties">
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
          <PermissionGate permission="create:properties" fallback={<Badge variant="secondary">No</Badge>}>
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
        </div>
        <div className="flex items-center justify-between">
          <span>Manage Users:</span>
          <PermissionGate permission="manage:users">
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
          <PermissionGate permission="manage:users" fallback={<Badge variant="secondary">No</Badge>}>
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
        </div>
        <div className="flex items-center justify-between">
          <span>Admin Access:</span>
          <PermissionGate permission="admin:system">
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
          <PermissionGate permission="admin:system" fallback={<Badge variant="secondary">No</Badge>}>
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
        </div>
        <div className="flex items-center justify-between">
          <span>Export Data:</span>
          <PermissionGate permission="export:properties">
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
          <PermissionGate permission="export:properties" fallback={<Badge variant="secondary">No</Badge>}>
            <Badge variant="default">Yes</Badge>
          </PermissionGate>
        </div>
      </div>
    </div>
  );
}; 