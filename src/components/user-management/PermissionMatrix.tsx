import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Grid, Edit, Save } from 'lucide-react';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';

interface Permission {
  id: string;
  action: string;
  resource: string;
  description: string;
  isActive: boolean;
}

interface Role {
  id: string;
  name: string;
  permissions: string[];
}

interface PermissionMatrixProps {
  roles?: Role[];
  permissions?: Permission[];
  isLoading?: boolean;
}

export function PermissionMatrix({ roles = [], permissions = [], isLoading = false }: PermissionMatrixProps) {
  const { hasPermission } = usePermissions({
    userId: 'user-1',
    companyId: 'company-1'
  });
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [isEditing, setIsEditing] = useState(false);

  // Mock data
  const mockRoles: Role[] = [
    {
      id: 'settings-admin',
      name: 'Settings Administrator',
      permissions: ['manage:company_profile', 'manage:security_settings', 'manage:user_management']
    },
    {
      id: 'user-management-admin',
      name: 'User Management Administrator',
      permissions: ['manage:user_management', 'manage:role_management', 'read:permission_matrix']
    },
    {
      id: 'settings-viewer',
      name: 'Settings Viewer',
      permissions: ['read:company_profile', 'read:security_settings', 'read:user_management']
    }
  ];

  const mockPermissions: Permission[] = [
    { id: '1', action: 'read', resource: 'company_profile', description: 'Read company profile', isActive: true },
    { id: '2', action: 'write', resource: 'company_profile', description: 'Write company profile', isActive: true },
    { id: '3', action: 'read', resource: 'security_settings', description: 'Read security settings', isActive: true },
    { id: '4', action: 'write', resource: 'security_settings', description: 'Write security settings', isActive: true },
    { id: '5', action: 'read', resource: 'user_management', description: 'Read user management', isActive: true },
    { id: '6', action: 'write', resource: 'user_management', description: 'Write user management', isActive: true },
    { id: '7', action: 'read', resource: 'role_management', description: 'Read role management', isActive: true },
    { id: '8', action: 'write', resource: 'role_management', description: 'Write role management', isActive: true },
    { id: '9', action: 'read', resource: 'permission_matrix', description: 'Read permission matrix', isActive: true },
    { id: '10', action: 'write', resource: 'permission_matrix', description: 'Write permission matrix', isActive: true }
  ];

  const allRoles = roles.length > 0 ? roles : mockRoles;
  const allPermissions = permissions.length > 0 ? permissions : mockPermissions;

  const hasPermissionForRole = (roleId: string, permissionId: string) => {
    const role = allRoles.find(r => r.id === roleId);
    const permission = allPermissions.find(p => p.id === permissionId);
    if (!role || !permission) return false;
    
    const permissionString = `${permission.action}:${permission.resource}`;
    return role.permissions.includes(permissionString);
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'read':
        return <Badge variant="secondary">Read</Badge>;
      case 'write':
        return <Badge variant="default">Write</Badge>;
      case 'admin':
        return <Badge variant="destructive">Admin</Badge>;
      case 'manage':
        return <Badge variant="default">Manage</Badge>;
      default:
        return <Badge variant="outline">{action}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="h-4 bg-muted rounded w-64 animate-pulse" />
          <div className="h-4 bg-muted rounded w-32 animate-pulse" />
        </div>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-muted rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Permission Matrix</h3>
          <p className="text-sm text-muted-foreground">
            Visual permission management for roles and users
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {hasPermission('read', 'management') && (
            <Badge variant="secondary">Can View</Badge>
          )}
          {hasPermission('update', 'management') && (
            <Button 
              variant={isEditing ? "default" : "outline"} 
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? <Save className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
              {isEditing ? 'Save' : 'Edit'}
            </Button>
          )}
        </div>
      </div>

      {/* Role Selector */}
      <div className="flex items-center space-x-4">
        <Select value={selectedRole} onValueChange={setSelectedRole}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Select a role to view" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {allRoles.map(role => (
              <SelectItem key={role.id} value={role.id}>
                {role.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Permission Matrix Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Grid className="h-5 w-5 mr-2" />
            Permissions Matrix
          </CardTitle>
          <CardDescription>
            {selectedRole === 'all' 
              ? 'Showing permissions for all roles' 
              : `Showing permissions for ${allRoles.find(r => r.id === selectedRole)?.name}`
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Permission</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  {selectedRole === 'all' ? (
                    allRoles.map(role => (
                      <TableHead key={role.id} className="text-center">
                        {role.name}
                      </TableHead>
                    ))
                  ) : (
                    <TableHead className="text-center">Has Permission</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {allPermissions.map(permission => (
                  <TableRow key={permission.id}>
                    <TableCell className="font-medium">
                      {permission.description}
                    </TableCell>
                    <TableCell>
                      {getActionBadge(permission.action)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{permission.resource}</Badge>
                    </TableCell>
                    {selectedRole === 'all' ? (
                      allRoles.map(role => (
                        <TableCell key={role.id} className="text-center">
                          {hasPermissionForRole(role.id, permission.id) ? (
                            <div className="flex justify-center">
                              <Checkbox 
                                checked={true} 
                                disabled={!isEditing || !hasPermission('update', 'management')}
                              />
                            </div>
                          ) : (
                            <div className="flex justify-center">
                              <Checkbox 
                                checked={false} 
                                disabled={!isEditing || !hasPermission('update', 'management')}
                              />
                            </div>
                          )}
                        </TableCell>
                      ))
                    ) : (
                      <TableCell className="text-center">
                        {hasPermissionForRole(selectedRole, permission.id) ? (
                          <div className="flex justify-center">
                            <Checkbox 
                              checked={true} 
                              disabled={!isEditing || !hasPermission('update', 'management')}
                            />
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <Checkbox 
                              checked={false} 
                              disabled={!isEditing || !hasPermission('update', 'management')}
                            />
                          </div>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Permissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allPermissions.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Roles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allRoles.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Active Permissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {allPermissions.filter(p => p.isActive).length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 