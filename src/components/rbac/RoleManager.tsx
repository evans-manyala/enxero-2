import React, { useState, useCallback } from 'react';
import { useRBAC } from '@/hooks/use-rbac';
import { RBACRole } from '@/types/rbac/unifiedRBAC';
import { Button } from '@/components/ui/unified';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';

import { toast } from 'sonner';

interface RoleManagerProps {
  userId: string;
  companyId: string;
  onRoleChange?: () => void;
  className?: string;
  showModuleAssignment?: boolean;
  showTemporaryRoles?: boolean;
  showRoleHistory?: boolean;
}

interface RoleAssignmentDialogProps {
  userId: string;
  companyId: string;
  roles: RBACRole[];
  onAssign: (assignment: {
    userId: string;
    roleId: string;
    moduleId?: string;
    reason?: string;
    approvedBy?: string;
  }) => Promise<void>;
  onClose: () => void;
  isOpen: boolean;
}

const RoleAssignmentDialog: React.FC<RoleAssignmentDialogProps> = ({
  userId,
  companyId: _companyId,
  roles,
  onAssign,
  onClose,
  isOpen
}) => {
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [selectedModule, setSelectedModule] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableModules = [
    { id: 'property-management', name: 'Property Management' },
    { id: 'visitor-management', name: 'Visitor Management' },
    { id: 'worker-management', name: 'Worker Management' },
    { id: 'patrol-management', name: 'Patrol Management' },
    { id: 'studio', name: 'Studio' },
    { id: 'settings', name: 'Settings' }
  ];

  const handleAssign = useCallback(async () => {
    if (!selectedRole) {
      toast.error('Please select a role');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAssign({
        userId,
        roleId: selectedRole,
        moduleId: selectedModule || undefined,
        reason: reason || undefined,
        approvedBy: 'current-user' // In real app, get from auth context
      });
      
      toast.success('Role assigned successfully');
      setSelectedRole('');
      setSelectedModule('');
      setReason('');
      onClose();
    } catch (error) {
      toast.error('Failed to assign role');
      console.error('Role assignment failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedRole, selectedModule, reason, userId, onAssign, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Assign Role</DialogTitle>
          <DialogDescription>
            Assign a role to this user. The role will determine their permissions and access levels.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map(role => (
                  <SelectItem key={role.id} value={role.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{role.name}</span>
                      {role.isSystem && (
                        <Badge variant="secondary" className="ml-2">System</Badge>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="module">Module (Optional)</Label>
            <Select value={selectedModule} onValueChange={setSelectedModule}>
              <SelectTrigger>
                <SelectValue placeholder="Select a module (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All modules</SelectItem>
                {availableModules.map(module => (
                  <SelectItem key={module.id} value={module.id}>
                    {module.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason (Optional)</Label>
            <Textarea
              id="reason"
              placeholder="Why is this role being assigned?"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={!selectedRole || isSubmitting}>
            {isSubmitting ? 'Assigning...' : 'Assign Role'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const RoleManager: React.FC<RoleManagerProps> = ({
  userId,
  companyId,
  onRoleChange,
  className,
  showModuleAssignment: _showModuleAssignment = true,
  showTemporaryRoles: _showTemporaryRoles = true,
  showRoleHistory: _showRoleHistory = false
}) => {
  const [isAssignmentDialogOpen, setIsAssignmentDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const {
    roles: { roles, userRoles },
    assignRole,
    revokeRole,
    isLoading,
    error
  } = useRBAC({
    userId: '', // Not needed for role management
    companyId,
    enableAudit: true,
    enableRoleManagement: true
  });

  const handleAssignRole = useCallback(async (assignment: {
    userId: string;
    roleId: string;
    moduleId?: string;
    reason?: string;
    approvedBy?: string;
  }) => {
    try {
      await assignRole(assignment);
      onRoleChange?.();
    } catch (error) {
      console.error('Failed to assign role:', error);
      throw error;
    }
  }, [assignRole, onRoleChange]);

  const handleRevokeRole = useCallback(async (roleId: string) => {
    try {
      await revokeRole({
        userId,
        roleId,
        reason: 'Revoked by admin',
        revokedBy: 'current-user' // In real app, get from auth context
      });
      onRoleChange?.();
      toast.success('Role revoked successfully');
    } catch (error) {
      toast.error('Failed to revoke role');
      console.error('Failed to revoke role:', error);
    }
  }, [revokeRole, userId, onRoleChange]);

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentUserRoles = userRoles.filter(ur => ur.userId === userId);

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
          Error loading roles: {error}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Current Roles Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Current Roles
            <Button
              onClick={() => setIsAssignmentDialogOpen(true)}
              size="sm"
            >
              Assign Role
            </Button>
          </CardTitle>
          <CardDescription>
            Roles currently assigned to this user
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentUserRoles.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <div className="w-12 h-12 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p>No roles assigned</p>
              <p className="text-sm">Click "Assign Role" to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentUserRoles.map(userRole => {
                const role = roles.find(r => r.id === userRole.roleId);
                if (!role) return null;

                return (
                  <div key={userRole.roleId} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{role.name}</span>
                          {role.isSystem && (
                            <Badge variant="secondary">System</Badge>
                          )}
                          {userRole.module?.id && (
                            <Badge variant="outline">{userRole.module.id}</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{role.description}</p>
                        {userRole.reason && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Reason: {userRole.reason}
                          </p>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleRevokeRole(userRole.roleId)}
                    >
                      Revoke
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Available Roles Section */}
      <Card>
        <CardHeader>
          <CardTitle>Available Roles</CardTitle>
          <CardDescription>
            All roles that can be assigned to users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
            
            <div className="grid gap-3">
              {filteredRoles.map(role => (
                <div key={role.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{role.name}</span>
                      {role.isSystem && (
                        <Badge variant="secondary">System</Badge>
                      )}
                      {!role.isActive && (
                        <Badge variant="destructive">Inactive</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant="outline">{role.subscriptionTier}</Badge>
                      {role.requiresMfa && (
                        <Badge variant="outline">MFA Required</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      {role.permissions.length} permissions
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Role Assignment Dialog */}
      <RoleAssignmentDialog
        userId={userId}
        companyId={companyId}
        roles={roles.filter(role => role.isActive)}
        onAssign={handleAssignRole}
        onClose={() => setIsAssignmentDialogOpen(false)}
        isOpen={isAssignmentDialogOpen}
      />
    </div>
  );
}; 