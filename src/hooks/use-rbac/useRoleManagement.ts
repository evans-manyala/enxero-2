import { useState, useEffect, useCallback, useMemo } from 'react';
import { roleService } from '@/services/rbac';
import { 
  RBACRole, 
  UserRoleAssignment, 
  RoleHierarchy, 
  TemporaryRole,
  RoleSearchParams,
  RoleSearchResult
} from '@/types/rbac/unifiedRBAC';

export interface UseRoleManagementOptions {
  companyId: string;
  userId?: string; // For user-specific role operations
  autoRefresh?: boolean;
  refreshInterval?: number; // milliseconds
  enableCaching?: boolean;
}

export interface UseRoleManagementReturn {
  // Role data
  roles: RBACRole[];
  userRoles: UserRoleAssignment[];
  temporaryRoles: TemporaryRole[];
  roleHierarchy: RoleHierarchy[];
  
  // Role management
  createRole: (role: Omit<RBACRole, 'id'>) => Promise<RBACRole>;
  updateRole: (roleId: string, updates: Partial<RBACRole>) => Promise<RBACRole>;
  deleteRole: (roleId: string) => Promise<void>;
  
  // Role assignment
  assignRole: (request: {
    userId: string;
    roleId: string;
    moduleId?: string;
    reason?: string;
    approvedBy?: string;
  }) => Promise<UserRoleAssignment>;
  
  revokeRole: (request: {
    userId: string;
    roleId: string;
    reason?: string;
    revokedBy: string;
  }) => Promise<void>;
  
  // Temporary roles
  createTemporaryRole: (temporaryRole: Omit<TemporaryRole, 'id'>) => Promise<TemporaryRole>;
  getTemporaryRoles: (userId: string) => Promise<TemporaryRole[]>;
  
  // Role hierarchy
  createRoleHierarchy: (hierarchy: RoleHierarchy) => Promise<RoleHierarchy>;
  getRoleHierarchy: (roleId: string) => Promise<RoleHierarchy[]>;
  getInheritedPermissions: (roleId: string) => Promise<string[]>;
  
  // Role search and filtering
  searchRoles: (params: RoleSearchParams) => Promise<RoleSearchResult>;
  getRole: (roleId: string) => Promise<RBACRole | null>;
  
  // Role validation
  validateRole: (role: RBACRole) => Promise<{
    isValid: boolean;
    errors: string[];
  }>;
  
  // Role statistics
  getRoleStatistics: () => Promise<{
    totalRoles: number;
    activeRoles: number;
    systemRoles: number;
    customRoles: number;
    rolesByTier: Record<string, number>;
  }>;
  
  // Computed values
  activeRoles: RBACRole[];
  systemRoles: RBACRole[];
  customRoles: RBACRole[];
  rolesByTier: Record<string, RBACRole[]>;
  
  // Loading states
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  
  // Actions
  refreshRoles: () => Promise<void>;
  clearRoles: () => void;
}

export function useRoleManagement({
  companyId,
  userId,
  autoRefresh = true,
  refreshInterval = 10 * 60 * 1000, // 10 minutes
  enableCaching = true
}: UseRoleManagementOptions): UseRoleManagementReturn {
  const [roles, setRoles] = useState<RBACRole[]>([]);
  const [userRoles, setUserRoles] = useState<UserRoleAssignment[]>([]);
  const [temporaryRoles, setTemporaryRoles] = useState<TemporaryRole[]>([]);
  const [roleHierarchy, setRoleHierarchy] = useState<RoleHierarchy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, _setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number>(0);

  // Load roles
  const loadRoles = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const [rolesResult, userRolesData, tempRolesData, hierarchyData] = await Promise.all([
        roleService.getRoles({ companyId }),
        roleService.getUserRoles(userId || '', companyId),
        roleService.getTemporaryRoles(userId || ''),
        roleService.getRoleHierarchy(companyId)
      ]);
      
      setRoles(rolesResult.roles);
      setUserRoles(userRolesData);
      setTemporaryRoles(tempRolesData);
      setRoleHierarchy(hierarchyData);
      setLastUpdated(Date.now());
    } catch (error) {
      setError('Failed to load roles');
      console.error('Failed to load roles:', error);
    } finally {
      setIsLoading(false);
    }
  }, [companyId, userId]);

  // Refresh roles
  const refreshRoles = useCallback(async () => {
    if (enableCaching) {
      roleService.clearRolesCache();
    }
    await loadRoles();
  }, [loadRoles, enableCaching]);

  // Create role
  const createRole = useCallback(async (role: Omit<RBACRole, 'id'>): Promise<RBACRole> => {
    try {
      const newRole = await roleService.createRole(role);
      await refreshRoles();
      return newRole;
    } catch (error) {
      console.error('Failed to create role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Update role
  const updateRole = useCallback(async (roleId: string, updates: Partial<RBACRole>): Promise<RBACRole> => {
    try {
      const updatedRole = await roleService.updateRole(roleId, updates);
      await refreshRoles();
      return updatedRole;
    } catch (error) {
      console.error('Failed to update role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Delete role
  const deleteRole = useCallback(async (roleId: string): Promise<void> => {
    try {
      await roleService.deleteRole(roleId);
      await refreshRoles();
    } catch (error) {
      console.error('Failed to delete role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Assign role
  const assignRole = useCallback(async (request: {
    userId: string;
    roleId: string;
    moduleId?: string;
    reason?: string;
    approvedBy?: string;
  }): Promise<UserRoleAssignment> => {
    try {
      const assignment = await roleService.assignRole(request);
      await refreshRoles();
      return assignment;
    } catch (error) {
      console.error('Failed to assign role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Revoke role
  const revokeRole = useCallback(async (request: {
    userId: string;
    roleId: string;
    reason?: string;
    revokedBy: string;
  }): Promise<void> => {
    try {
      await roleService.revokeRole(request);
      await refreshRoles();
    } catch (error) {
      console.error('Failed to revoke role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Create temporary role
  const createTemporaryRole = useCallback(async (temporaryRole: Omit<TemporaryRole, 'id'>): Promise<TemporaryRole> => {
    try {
      const newTempRole = await roleService.createTemporaryRole(temporaryRole);
      await refreshRoles();
      return newTempRole;
    } catch (error) {
      console.error('Failed to create temporary role:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Get temporary roles
  const getTemporaryRoles = useCallback(async (userId: string): Promise<TemporaryRole[]> => {
    try {
      return await roleService.getTemporaryRoles(userId);
    } catch (error) {
      console.error('Failed to get temporary roles:', error);
      throw error;
    }
  }, []);

  // Create role hierarchy
  const createRoleHierarchy = useCallback(async (hierarchy: RoleHierarchy): Promise<RoleHierarchy> => {
    try {
      const newHierarchy = await roleService.createRoleHierarchy(hierarchy);
      await refreshRoles();
      return newHierarchy;
    } catch (error) {
      console.error('Failed to create role hierarchy:', error);
      throw error;
    }
  }, [refreshRoles]);

  // Get role hierarchy
  const getRoleHierarchy = useCallback(async (roleId: string): Promise<RoleHierarchy[]> => {
    try {
      return await roleService.getRoleHierarchy(roleId);
    } catch (error) {
      console.error('Failed to get role hierarchy:', error);
      throw error;
    }
  }, []);

  // Get inherited permissions
  const getInheritedPermissions = useCallback(async (roleId: string): Promise<string[]> => {
    try {
      return await roleService.getInheritedPermissions(roleId);
    } catch (error) {
      console.error('Failed to get inherited permissions:', error);
      throw error;
    }
  }, []);

  // Search roles
  const searchRoles = useCallback(async (params: RoleSearchParams): Promise<RoleSearchResult> => {
    try {
      return await roleService.getRoles({ ...params, companyId });
    } catch (error) {
      console.error('Failed to search roles:', error);
      throw error;
    }
  }, [companyId]);

  // Get role
  const getRole = useCallback(async (roleId: string): Promise<RBACRole | null> => {
    try {
      return await roleService.getRole(roleId);
    } catch (error) {
      console.error('Failed to get role:', error);
      throw error;
    }
  }, []);

  // Validate role
  const validateRole = useCallback(async (role: RBACRole): Promise<{
    isValid: boolean;
    errors: string[];
  }> => {
    try {
      return await roleService.validateRole(role);
    } catch (error) {
      console.error('Failed to validate role:', error);
      throw error;
    }
  }, []);

  // Get role statistics
  const getRoleStatistics = useCallback(async (): Promise<{
    totalRoles: number;
    activeRoles: number;
    systemRoles: number;
    customRoles: number;
    rolesByTier: Record<string, number>;
  }> => {
    try {
      return await roleService.getRoleStatistics(companyId);
    } catch (error) {
      console.error('Failed to get role statistics:', error);
      throw error;
    }
  }, [companyId]);

  // Clear roles
  const clearRoles = useCallback(() => {
    setRoles([]);
    setUserRoles([]);
    setTemporaryRoles([]);
    setRoleHierarchy([]);
    setError(null);
    setLastUpdated(0);
  }, []);

  // Auto-refresh effect
  useEffect(() => {
    if (!autoRefresh || !companyId) return;

    const interval = setInterval(() => {
      const timeSinceUpdate = Date.now() - lastUpdated;
      if (timeSinceUpdate >= refreshInterval) {
        refreshRoles();
      }
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, lastUpdated, refreshRoles, companyId]);

  // Initial load
  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  // Computed values
  const activeRoles = useMemo(() => {
    return roles.filter(role => role.isActive);
  }, [roles]);

  const systemRoles = useMemo(() => {
    return roles.filter(role => role.isSystem);
  }, [roles]);

  const customRoles = useMemo(() => {
    return roles.filter(role => !role.isSystem);
  }, [roles]);

  const rolesByTier = useMemo(() => {
    const grouped: Record<string, RBACRole[]> = {};
    roles.forEach(role => {
      const tier = role.subscriptionTier || 'basic';
      if (!grouped[tier]) {
        grouped[tier] = [];
      }
      grouped[tier].push(role);
    });
    return grouped;
  }, [roles]);

  return {
    // Role data
    roles,
    userRoles,
    temporaryRoles,
    roleHierarchy,
    
    // Role management
    createRole,
    updateRole,
    deleteRole,
    
    // Role assignment
    assignRole,
    revokeRole,
    
    // Temporary roles
    createTemporaryRole,
    getTemporaryRoles,
    
    // Role hierarchy
    createRoleHierarchy,
    getRoleHierarchy,
    getInheritedPermissions,
    
    // Role search and filtering
    searchRoles,
    getRole,
    
    // Role validation
    validateRole,
    
    // Role statistics
    getRoleStatistics,
    
    // Computed values
    activeRoles,
    systemRoles,
    customRoles,
    rolesByTier,
    
    // Loading states
    isLoading,
    isRefreshing,
    error,
    
    // Actions
    refreshRoles,
    clearRoles
  };
} 