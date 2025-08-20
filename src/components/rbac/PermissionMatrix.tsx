import React, { useState, useCallback, useMemo } from 'react';
import { useRBAC } from '@/hooks/use-rbac';
import { RBACPermission, RBACRole } from '@/types/rbac/unifiedRBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';

import { toast } from 'sonner';

interface PermissionMatrixProps {
  userId?: string;
  companyId: string;
  onPermissionChange?: () => void;
  className?: string;
  showModuleFilter?: boolean;
  showSubscriptionFilter?: boolean;
  showBulkOperations?: boolean;
}

interface PermissionCellProps {
  role: RBACRole;
  permission: RBACPermission;
  isChecked: boolean;
  onToggle: (roleId: string, permissionId: string) => void;
  disabled?: boolean;
}

const PermissionCell: React.FC<PermissionCellProps> = ({
  role,
  permission,
  isChecked,
  onToggle,
  disabled = false
}) => {
  const handleToggle = useCallback(() => {
    if (!disabled) {
      onToggle(role.id, permission.id);
    }
  }, [role.id, permission.id, onToggle, disabled]);

  return (
    <div className="flex items-center justify-center p-2">
      <Checkbox
        checked={isChecked}
        onCheckedChange={handleToggle}
        disabled={disabled || role.isSystem}
        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />
    </div>
  );
};

export const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  userId,
  companyId,
  onPermissionChange,
  className,
  showModuleFilter = true,
  showSubscriptionFilter = true,
  showBulkOperations = true
}) => {
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedSubscription, setSelectedSubscription] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');

  const {
    roles: { roles },
    isLoading,
    error
  } = useRBAC({
    userId: userId || '',
    companyId,
    enableAudit: true,
    enableRoleManagement: true
  });

  // Mock permissions data for now - in a real implementation, this would come from the RBAC service
  const permissions: RBACPermission[] = useMemo(() => [
    {
      id: 'perm-1',
      name: 'Read Management',
      description: 'Read user management',
      action: 'read',
      resource: 'management',
      moduleId: 'user-management',
      isSystem: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 'perm-2',
      name: 'Write Management',
      description: 'Write user management',
      action: 'write',
      resource: 'management',
      moduleId: 'user-management',
      isSystem: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 'perm-3',
      name: 'Read Properties',
      description: 'Read property data',
      action: 'read',
      resource: 'properties',
      moduleId: 'property-management',
      isSystem: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 'perm-4',
      name: 'Write Properties',
      description: 'Write property data',
      action: 'write',
      resource: 'properties',
      moduleId: 'property-management',
      isSystem: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ], []);

  // Filter permissions based on search and filters
  const filteredPermissions = useMemo(() => {
    return permissions.filter((permission: RBACPermission) => {
      const matchesSearch = permission.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          permission.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          permission.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesModule = selectedModule === 'all' || permission.moduleId === selectedModule;
      const matchesSubscription = selectedSubscription === 'all' || true; // subscriptionTier not available in RBACPermission
      
      return matchesSearch && matchesModule && matchesSubscription;
    });
  }, [permissions, searchTerm, selectedModule, selectedSubscription]);

  // Filter roles based on selection
  const filteredRoles = useMemo(() => {
    if (selectedRole === 'all') {
      return roles;
    }
    return roles.filter(role => role.id === selectedRole);
  }, [roles, selectedRole]);

  // Create permission matrix
  const permissionMatrix = useMemo(() => {
    const matrix: Record<string, Record<string, boolean>> = {};
    
    filteredRoles.forEach(role => {
      matrix[role.id] = {};
      filteredPermissions.forEach(permission => {
        matrix[role.id][permission.id] = role.permissions.includes(permission.id);
      });
    });
    
    return matrix;
  }, [filteredRoles, filteredPermissions]);

  const handlePermissionToggle = useCallback(async (roleId: string, permissionId: string) => {
    try {
      const role = roles.find(r => r.id === roleId);
      if (!role) return;

      const hasPermission = role.permissions.includes(permissionId);
      const _permission = permissions.find(p => p.id === permissionId);
      
      if (hasPermission) {
        // Remove permission
        // In a real implementation, this would call the role service
        toast.success('Permission removed');
      } else {
        // Add permission
        // In a real implementation, this would call the role service
        toast.success('Permission added');
      }
      
      onPermissionChange?.();
    } catch (error) {
      toast.error('Failed to update permission');
      console.error('Permission toggle failed:', error);
    }
  }, [roles, permissions, onPermissionChange]);

  const handleBulkToggle = useCallback(async (action: 'add' | 'remove') => {
    try {
      // In a real implementation, this would perform bulk operations
      toast.success(`Bulk ${action} completed`);
      onPermissionChange?.();
    } catch (error) {
      toast.error(`Bulk ${action} failed`);
      console.error('Bulk operation failed:', error);
    }
  }, [onPermissionChange]);

  const availableModules = [
    { id: 'all', name: 'All Modules' },
    { id: 'property-management', name: 'Property Management' },
    { id: 'visitor-management', name: 'Visitor Management' },
    { id: 'worker-management', name: 'Worker Management' },
    { id: 'patrol-management', name: 'Patrol Management' },
    { id: 'studio', name: 'Studio' },
    { id: 'settings', name: 'Settings' }
  ];

  const subscriptionTiers = [
    { id: 'all', name: 'All Tiers' },
    { id: 'basic', name: 'Basic' },
    { id: 'professional', name: 'Professional' },
    { id: 'enterprise', name: 'Enterprise' }
  ];

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className || ''}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className={className}>
        <AlertDescription>
          Error loading permissions: {error}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
          <CardDescription>
            Manage permissions across roles and resources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <Input
                placeholder="Search permissions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {showModuleFilter && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Module</label>
                <Select value={selectedModule} onValueChange={setSelectedModule}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModules.map(module => (
                      <SelectItem key={module.id} value={module.id}>
                        {module.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {showSubscriptionFilter && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Subscription Tier</label>
                <Select value={selectedSubscription} onValueChange={setSelectedSubscription}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {subscriptionTiers.map(tier => (
                      <SelectItem key={tier.id} value={tier.id}>
                        {tier.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map(role => (
                    <SelectItem key={role.id} value={role.id}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {showBulkOperations && (
            <div className="flex items-center space-x-2 mt-4 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkToggle('add')}
              >
                Bulk Add
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkToggle('remove')}
              >
                Bulk Remove
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Matrix Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="p-4 text-left font-medium min-w-[200px]">Permission</th>
                  {filteredRoles.map(role => (
                    <th key={role.id} className="p-4 text-center font-medium min-w-[120px]">
                      <div className="space-y-1">
                        <div className="font-medium">{role.name}</div>
                        {role.isSystem && (
                          <Badge variant="secondary" className="text-xs">System</Badge>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredPermissions.map(permission => (
                  <tr key={permission.id} className="border-b hover:bg-muted/30">
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="font-medium">
                          {permission.action} {permission.resource}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {permission.description}
                        </div>
                        <div className="flex items-center space-x-2">
                          {permission.moduleId && (
                            <Badge variant="outline" className="text-xs">
                              {permission.moduleId}
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-xs">
                            {permission.isSystem ? 'System' : 'Custom'}
                          </Badge>
                        </div>
                      </div>
                    </td>
                    {filteredRoles.map(role => (
                      <td key={role.id} className="p-4">
                        <PermissionCell
                          role={role}
                          permission={permission}
                          isChecked={permissionMatrix[role.id]?.[permission.id] || false}
                          onToggle={handlePermissionToggle}
                          disabled={role.isSystem}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Summary Section */}
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary">{filteredRoles.length}</div>
              <div className="text-sm text-muted-foreground">Roles</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary">{filteredPermissions.length}</div>
              <div className="text-sm text-muted-foreground">Permissions</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary">
                {Object.values(permissionMatrix).flat().filter(Boolean).length}
              </div>
              <div className="text-sm text-muted-foreground">Active Permissions</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 