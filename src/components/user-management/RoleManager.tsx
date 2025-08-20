import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';


import { Plus, Edit, Trash2, Users, Shield, Settings } from 'lucide-react';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystem: boolean;
  isActive: boolean;
  subscriptionTier: string;
}

interface RoleManagerProps {
  roles?: Role[];
  isLoading?: boolean;
}

export function RoleManager({ roles = [], isLoading = false }: RoleManagerProps) {
  const { hasPermission } = usePermissions({
    userId: 'user-1',
    companyId: 'company-1'
  });
  const [_selectedRole, _setSelectedRole] = useState<string>('all');

  // Mock roles data
  const mockRoles: Role[] = [
    {
      id: 'settings-admin',
      name: 'Settings Administrator',
      description: 'Company-level settings management',
      permissions: ['manage:company_profile', 'manage:security_settings', 'manage:user_management'],
      userCount: 3,
      isSystem: true,
      isActive: true,
      subscriptionTier: 'premium'
    },
    {
      id: 'user-management-admin',
      name: 'User Management Administrator',
      description: 'Specialized user and role management',
      permissions: ['manage:user_management', 'manage:role_management', 'read:permission_matrix'],
      userCount: 2,
      isSystem: true,
      isActive: true,
      subscriptionTier: 'premium'
    },
    {
      id: 'settings-viewer',
      name: 'Settings Viewer',
      description: 'Read-only access to settings',
      permissions: ['read:company_profile', 'read:security_settings', 'read:user_management'],
      userCount: 8,
      isSystem: true,
      isActive: true,
      subscriptionTier: 'basic'
    }
  ];

  const allRoles = roles.length > 0 ? roles : mockRoles;

  const getRoleBadge = (role: Role) => {
    if (role.isSystem) {
      return <Badge variant="default">System</Badge>;
    }
    return <Badge variant="secondary">Custom</Badge>;
  };

  const getSubscriptionBadge = (tier: string) => {
    switch (tier) {
      case 'enterprise':
        return <Badge variant="default">Enterprise</Badge>;
      case 'premium':
        return <Badge variant="secondary">Premium</Badge>;
      case 'basic':
        return <Badge variant="outline">Basic</Badge>;
      default:
        return <Badge variant="outline">{tier}</Badge>;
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
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-muted rounded animate-pulse" />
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
          <h3 className="text-lg font-semibold">Roles</h3>
          <p className="text-sm text-muted-foreground">
            Manage roles and their permissions
          </p>
        </div>
        {hasPermission('create', 'management') && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Role
          </Button>
        )}
      </div>

      {/* Roles List */}
      <div className="space-y-2">
        {allRoles.map(role => (
          <Card key={role.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{role.name}</div>
                    <div className="text-sm text-muted-foreground">{role.description}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      {getRoleBadge(role)}
                      {getSubscriptionBadge(role.subscriptionTier)}
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Users className="h-3 w-3 mr-1" />
                        {role.userCount} users
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {role.permissions.length} permissions
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {role.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    {hasPermission('update', 'management') && (
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    {hasPermission('delete', 'management') && !role.isSystem && (
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {allRoles.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              No roles found
            </div>
            {hasPermission('create', 'management') && (
              <Button className="mt-4">
                <Plus className="h-4 w-4 mr-2" />
                Create First Role
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
} 