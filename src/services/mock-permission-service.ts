import { getUserById, getUserByRole } from '@/data/mock-users';

export interface PermissionCheckResult {
  hasPermission: boolean;
  reason?: string;
}

export interface BatchPermissionResult {
  userId: string;
  results: Array<{
    permission: string;
    granted: boolean;
    reason?: string;
  }>;
  timestamp: Date;
}

export const mockPermissionService = {
  // Get user permissions
  getUserPermissions: async (userId: string): Promise<string[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const user = getUserById(userId);
    return user?.permissions || [];
  },
  
  // Check single permission
  checkPermission: async (userId: string, permission: string): Promise<PermissionCheckResult> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const user = getUserById(userId);
    if (!user) {
      return {
        hasPermission: false,
        reason: 'User not found'
      };
    }
    
    const hasPermission = user.permissions.includes(permission);
    return {
      hasPermission,
      reason: hasPermission ? undefined : 'Permission not granted'
    };
  },
  
  // Get user role
  getUserRole: async (userId: string): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const user = getUserById(userId);
    return user?.role || 'guest';
  },
  
  // Batch check permissions
  batchCheckPermissions: async (
    userId: string, 
    permissions: string[]
  ): Promise<BatchPermissionResult> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const user = getUserById(userId);
    if (!user) {
      return {
        userId,
        results: permissions.map(permission => ({
          permission,
          granted: false,
          reason: 'User not found'
        })),
        timestamp: new Date()
      };
    }
    
    const results = permissions.map(permission => ({
      permission,
      granted: user.permissions.includes(permission),
      reason: user.permissions.includes(permission) ? undefined : 'Permission not granted'
    }));
    
    return {
      userId,
      results,
      timestamp: new Date()
    };
  },
  
  // Get users by role
  getUsersByRole: async (role: string): Promise<unknown[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const user = getUserByRole(role);
    return user ? [user] : [];
  },
  
  // Get all roles
  getAllRoles: async (): Promise<string[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));
    
    return ['super_admin', 'admin', 'manager', 'user', 'guest'];
  },
  
  // Get all permissions
  getAllPermissions: async (): Promise<string[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));
    
    return [
      'read:properties',
      'write:properties',
      'admin:system',
      'manage:users',
      'view:analytics',
      'manage:tickets',
      'view:reports',
      'manage:settings',
      'super_admin:system'
    ];
  },
  
  // Update user permissions (mock - doesn't actually persist)
  updateUserPermissions: async (
    userId: string, 
    _permissions: string[]
  ): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const user = getUserById(userId);
    if (!user) {
      return false;
    }
    
    // In a real app, this would update the database
    // For mock purposes, we just return success
    return true;
  },
  
  // Update user role (mock - doesn't actually persist)
  updateUserRole: async (userId: string, _role: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const user = getUserById(userId);
    if (!user) {
      return false;
    }
    
    // In a real app, this would update the database
    // For mock purposes, we just return success
    return true;
  }
}; 