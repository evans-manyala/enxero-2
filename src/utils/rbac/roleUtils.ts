import { RBACRole, UserRoleAssignment, TemporaryRole } from '@/types/rbac/unifiedRBAC';

// Role validation utilities
export const validateRole = (
  role: RBACRole,
  existingRoles: RBACRole[]
): { isValid: boolean; errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check required fields
  if (!role.name) errors.push('Role name is required');
  if (!role.description) warnings.push('Role description is recommended');
  if (!role.permissions || role.permissions.length === 0) warnings.push('Role has no permissions');
  
  // Check for duplicate names
  const duplicateName = existingRoles.find(r => 
    r.id !== role.id && r.name.toLowerCase() === role.name.toLowerCase()
  );
  if (duplicateName) errors.push('Role name already exists');
  
  // Check for circular hierarchy - not available in current RBACRole type
  // if (role.hierarchy) {
  //   const hasCircularReference = checkCircularHierarchy(role, existingRoles);
  //   if (hasCircularReference) errors.push('Circular hierarchy reference detected');
  // }
  
  // Check permission conflicts
  const permissionConflicts = checkPermissionConflicts(role.permissions);
  if (permissionConflicts.length > 0) {
    warnings.push(`Permission conflicts detected: ${permissionConflicts.join(', ')}`);
  }
  
  // Check subscription tier compatibility - not available in current RBACRole type
  // if (role.subscriptionTier) {
  //   const tierCompatibility = checkSubscriptionTierCompatibility(role);
  //   if (!tierCompatibility.isCompatible) {
  //     errors.push(`Subscription tier incompatibility: ${tierCompatibility.reason}`);
  //   }
  // }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

// Check for circular hierarchy references - not available in current RBACRole type
export const checkCircularHierarchy = (
  _role: RBACRole,
  _existingRoles: RBACRole[]
): boolean => {
  // Hierarchy not available in current RBACRole type
  return false;
};

// Check permission conflicts within a role
export const checkPermissionConflicts = (
  permissions: string[]
): string[] => {
  const conflicts: string[] = [];
  
  // Check for duplicate permissions
  const duplicates = permissions.filter((perm, index) => 
    permissions.findIndex(p => p === perm) !== index
  );
  
  if (duplicates.length > 0) {
    conflicts.push('Duplicate permissions');
  }
  
  // Note: Data scope conflicts and other detailed permission analysis
  // would require the actual permission objects, not just permission IDs
  // This is a simplified check for the current RBACRole structure
  
  return conflicts;
};

// Check subscription tier compatibility - not available in current RBACRole type
export const checkSubscriptionTierCompatibility = (
  _role: RBACRole
): { isCompatible: boolean; reason?: string } => {
  // Subscription tier not available in current RBACRole type
  return { isCompatible: true };
};

// Role hierarchy utilities - not available in current RBACRole type
export const getRoleHierarchy = (
  _roleId: string,
  _roles: RBACRole[]
): { ancestors: RBACRole[]; descendants: RBACRole[] } => {
  // Hierarchy not available in current RBACRole type
  return { ancestors: [], descendants: [] };
};

// Get inherited permissions from role hierarchy - not available in current RBACRole type
export const getInheritedPermissions = (
  _roleId: string,
  _roles: RBACRole[]
): unknown[] => {
  // Hierarchy not available in current RBACRole type
  return [];
};

// Role assignment utilities
export const validateRoleAssignment = (
  assignment: UserRoleAssignment,
  roles: RBACRole[],
  existingAssignments: UserRoleAssignment[]
): { isValid: boolean; errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check if role exists
  const role = roles.find(r => r.id === assignment.roleId);
  if (!role) {
    errors.push('Role does not exist');
  } else {
    // Check if role is active
    if (!role.isActive) {
      errors.push('Role is not active');
    }
    
    // Check subscription tier compatibility - not available in current RBACRole type
    // if (role.subscriptionTier) {
    //   // This would check against user's subscription tier
    //   warnings.push('Subscription tier compatibility should be verified');
    // }
  }
  
  // Check for duplicate assignments
  const duplicateAssignment = existingAssignments.find(a => 
    a.userId === assignment.userId && 
    a.roleId === assignment.roleId &&
    a.isActive
  );
  
  if (duplicateAssignment) {
    errors.push('User already has this role assigned');
  }
  
  // Check role limits - not available in current RBACRole type
  // if (role?.maxUsers) {
  //   const currentAssignments = existingAssignments.filter(a => 
  //     a.roleId === assignment.roleId && 
  //     a.isActive
  //   );
  //   
  //   if (currentAssignments.length >= role.maxUsers) {
  //     errors.push('Role has reached maximum user limit');
  //   }
  // }
  
  // Check for conflicting roles
  const conflictingRoles = checkConflictingRoles(assignment, existingAssignments, roles);
  if (conflictingRoles.length > 0) {
    warnings.push(`Conflicting roles detected: ${conflictingRoles.join(', ')}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

// Check for conflicting role assignments
export const checkConflictingRoles = (
  assignment: UserRoleAssignment,
  existingAssignments: UserRoleAssignment[],
  roles: RBACRole[]
): string[] => {
  const conflicts: string[] = [];
  
  const userRoles = existingAssignments.filter(a => 
    a.userId === assignment.userId && 
    a.isActive
  );
  
  userRoles.forEach(userRole => {
    const existingRole = roles.find(r => r.id === userRole.roleId);
    const newRole = roles.find(r => r.id === assignment.roleId);
    
    if (existingRole && newRole) {
      // Check for mutually exclusive roles
      if (existingRole.name.includes('Admin') && newRole.name.includes('User')) {
        conflicts.push(`${existingRole.name} vs ${newRole.name}`);
      }
      
      // Check for hierarchy conflicts - not available in current RBACRole type
      // if (existingRole.hierarchy === newRole.id || newRole.hierarchy === existingRole.id) {
      //   conflicts.push('Hierarchy conflict');
      // }
    }
  });
  
  return conflicts;
};

// Temporary role utilities - not available in current TemporaryRole type
export const validateTemporaryRole = (
  tempRole: TemporaryRole,
  roles: RBACRole[]
): { isValid: boolean; errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check if role exists
  const role = roles.find(r => r.id === tempRole.roleId);
  if (!role) {
    errors.push('Role does not exist');
  }
  
  // Check date validity - not available in current TemporaryRole type
  // if (tempRole.startDate >= tempRole.endDate) {
  //   errors.push('Start date must be before end date');
  // }
  
  // if (tempRole.startDate < new Date()) {
  //   warnings.push('Start date is in the past');
  // }
  
  // Check duration limits - not available in current TemporaryRole type
  // const duration = tempRole.endDate.getTime() - tempRole.startDate.getTime();
  // const maxDuration = 30 * 24 * 60 * 60 * 1000; // 30 days
  
  // if (duration > maxDuration) {
  //   errors.push('Temporary role duration cannot exceed 30 days');
  // }
  
  // Check reason
  if (!tempRole.reason || tempRole.reason.trim().length < 10) {
    warnings.push('Reason should be at least 10 characters long');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

// Role filtering utilities
export const filterRolesByType = (
  roles: RBACRole[],
  type: 'system' | 'custom'
): RBACRole[] => {
  return roles.filter(role => 
    type === 'system' ? role.isSystem : !role.isSystem
  );
};

export const filterRolesBySubscription = (
  roles: RBACRole[],
  _subscriptionTier: string
): RBACRole[] => {
  // Subscription tier not available in current RBACRole type
  return roles;
};

export const filterActiveRoles = (
  roles: RBACRole[]
): RBACRole[] => {
  return roles.filter(role => role.isActive);
};

// Role statistics utilities
export const getRoleStatistics = (
  roles: RBACRole[],
  assignments: UserRoleAssignment[]
): {
  totalRoles: number;
  activeRoles: number;
  systemRoles: number;
  customRoles: number;
  totalAssignments: number;
  activeAssignments: number;
  averagePermissionsPerRole: number;
  mostUsedRole: string | null;
} => {
  const activeRoles = roles.filter(r => r.isActive);
  const systemRoles = roles.filter(r => r.isSystem);
  const customRoles = roles.filter(r => !r.isSystem);
  const activeAssignments = assignments.filter(a => a.isActive);
  
  // Calculate average permissions per role
  const totalPermissions = roles.reduce((sum, role) => sum + role.permissions.length, 0);
  const averagePermissionsPerRole = roles.length > 0 ? totalPermissions / roles.length : 0;
  
  // Find most used role
  const roleUsage = assignments.reduce((usage, assignment) => {
    usage[assignment.roleId] = (usage[assignment.roleId] || 0) + 1;
    return usage;
  }, {} as Record<string, number>);
  
  const mostUsedRoleId = Object.entries(roleUsage)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || null;
  
  const mostUsedRole = mostUsedRoleId ? roles.find(r => r.id === mostUsedRoleId)?.name || null : null;
  
  return {
    totalRoles: roles.length,
    activeRoles: activeRoles.length,
    systemRoles: systemRoles.length,
    customRoles: customRoles.length,
    totalAssignments: assignments.length,
    activeAssignments: activeAssignments.length,
    averagePermissionsPerRole,
    mostUsedRole
  };
};

// Role export utilities
export const exportRolesToCSV = (roles: RBACRole[]): string => {
  const headers = ['ID', 'Name', 'Description', 'Type', 'Active', 'Permissions Count', 'Subscription Tier'];
  const rows = roles.map(role => [
    role.id,
    role.name,
    role.description,
    role.isSystem ? 'System' : 'Custom',
    role.isActive ? 'Yes' : 'No',
    role.permissions.length.toString(),
    'N/A' // Subscription tier not available in current RBACRole type
  ]);
  
  return [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
};

export const exportRoleAssignmentsToCSV = (assignments: UserRoleAssignment[]): string => {
  const headers = ['User ID', 'Role ID', 'Assigned At', 'Assigned By', 'Active', 'Expires At'];
  const rows = assignments.map(assignment => [
    assignment.userId,
    assignment.roleId,
    assignment.assignedAt.toISOString(),
    assignment.assignedBy,
    assignment.isActive ? 'Yes' : 'No',
    assignment.expiresAt?.toISOString() || ''
  ]);
  
  return [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
}; 