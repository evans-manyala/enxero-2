import { apiClient } from '../api/client';
import { 
  RBACRole, 
  UserRoleAssignment, 
  RoleHierarchy, 
  TemporaryRole 
} from '@/types/rbac/unifiedRBAC';

export interface RoleAssignmentRequest {
  userId: string;
  roleId: string;
  moduleId?: string;
  reason?: string;
  approvedBy?: string;
  conditions?: Record<string, unknown>;
  deviceId?: string;
  ipAddress?: string;
}

export interface RoleRevocationRequest {
  userId: string;
  roleId: string;
  reason?: string;
  revokedBy: string;
}

export interface RoleSearchParams {
  companyId?: string;
  moduleId?: string;
  isActive?: boolean;
  subscriptionTier?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface RoleSearchResult {
  roles: RBACRole[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class RoleService {
  private cache = new Map<string, { data: RBACRole[]; timestamp: number }>();
  private cacheTTL = 10 * 60 * 1000; // 10 minutes

  constructor() {
    // Initialize cache cleanup
    setInterval(() => this.cleanupCache(), this.cacheTTL);
  }

  /**
   * Create a new role
   */
  async createRole(role: Omit<RBACRole, 'id'>): Promise<RBACRole> {
    try {
      const response = await apiClient.post<RBACRole>('/rbac/roles', role);
      this.clearRolesCache();
      return response.data;
    } catch (error) {
      console.error('Failed to create role:', error);
      throw new Error('Failed to create role');
    }
  }

  /**
   * Update an existing role
   */
  async updateRole(roleId: string, updates: Partial<RBACRole>): Promise<RBACRole> {
    try {
      const response = await apiClient.put<RBACRole>(`/rbac/roles/${roleId}`, updates);
      this.clearRolesCache();
      return response.data;
    } catch (error) {
      console.error('Failed to update role:', error);
      throw new Error('Failed to update role');
    }
  }

  /**
   * Delete a role
   */
  async deleteRole(roleId: string): Promise<void> {
    try {
      await apiClient.delete(`/rbac/roles/${roleId}`);
      this.clearRolesCache();
    } catch (error) {
      console.error('Failed to delete role:', error);
      throw new Error('Failed to delete role');
    }
  }

  /**
   * Get all roles with optional filtering
   */
  async getRoles(params?: RoleSearchParams): Promise<RoleSearchResult> {
    const cacheKey = `roles:${JSON.stringify(params)}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTTL) {
      return {
        roles: cached.data,
        total: cached.data.length,
        page: 1,
        limit: cached.data.length,
        totalPages: 1
      };
    }

    try {
      const queryParams = new URLSearchParams();
      if (params?.companyId) queryParams.append('companyId', params.companyId);
      if (params?.moduleId) queryParams.append('moduleId', params.moduleId);
      if (params?.isActive !== undefined) queryParams.append('isActive', params.isActive.toString());
      if (params?.subscriptionTier) queryParams.append('subscriptionTier', params.subscriptionTier);
      if (params?.search) queryParams.append('search', params.search);
      if (params?.page) queryParams.append('page', params.page.toString());
      if (params?.limit) queryParams.append('limit', params.limit.toString());

      const response = await apiClient.get<RoleSearchResult>(`/rbac/roles?${queryParams}`);
      const result = response.data;
      
      this.cache.set(cacheKey, {
        data: result.roles,
        timestamp: Date.now()
      });
      
      return result;
    } catch (error) {
      console.error('Failed to fetch roles:', error);
      return { roles: [], total: 0, page: 1, limit: 10, totalPages: 0 };
    }
  }

  /**
   * Get a specific role by ID
   */
  async getRole(roleId: string): Promise<RBACRole | null> {
    try {
      const response = await apiClient.get<RBACRole>(`/rbac/roles/${roleId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch role:', error);
      return null;
    }
  }

  /**
   * Assign a role to a user
   */
  async assignRole(request: RoleAssignmentRequest): Promise<UserRoleAssignment> {
    try {
      const response = await apiClient.post<UserRoleAssignment>('/rbac/users/roles', {
        ...request,
        grantedAt: new Date(),
        isActive: true
      });
      
      // Clear user-specific caches
      this.clearUserRolesCache(request.userId);
      return response.data;
    } catch (error) {
      console.error('Failed to assign role:', error);
      throw new Error('Failed to assign role');
    }
  }

  /**
   * Revoke a role from a user
   */
  async revokeRole(request: RoleRevocationRequest): Promise<void> {
    try {
      await apiClient.delete(`/rbac/users/${request.userId}/roles/${request.roleId}`);
      
      // Clear user-specific caches
      this.clearUserRolesCache(request.userId);
    } catch (error) {
      console.error('Failed to revoke role:', error);
      throw new Error('Failed to revoke role');
    }
  }

  /**
   * Get user's role assignments
   */
  async getUserRoles(userId: string, companyId: string): Promise<UserRoleAssignment[]> {
    try {
      const response = await apiClient.get<UserRoleAssignment[]>(`/rbac/users/${userId}/roles?companyId=${companyId}`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to fetch user roles:', error);
      return [];
    }
  }

  /**
   * Create temporary role assignment
   */
  async createTemporaryRole(temporaryRole: Omit<TemporaryRole, 'id'>): Promise<TemporaryRole> {
    try {
      const response = await apiClient.post<TemporaryRole>('/rbac/temporary-roles', temporaryRole);
      return response.data;
    } catch (error) {
      console.error('Failed to create temporary role:', error);
      throw new Error('Failed to create temporary role');
    }
  }

  /**
   * Get active temporary roles for a user
   */
  async getTemporaryRoles(userId: string): Promise<TemporaryRole[]> {
    try {
      const response = await apiClient.get<TemporaryRole[]>(`/rbac/users/${userId}/temporary-roles`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to fetch temporary roles:', error);
      return [];
    }
  }

  /**
   * Create role hierarchy relationship
   */
  async createRoleHierarchy(hierarchy: RoleHierarchy): Promise<RoleHierarchy> {
    try {
      const response = await apiClient.post<RoleHierarchy>('/rbac/role-hierarchy', hierarchy);
      this.clearRolesCache();
      return response.data;
    } catch (error) {
      console.error('Failed to create role hierarchy:', error);
      throw new Error('Failed to create role hierarchy');
    }
  }

  /**
   * Get role hierarchy for a role
   */
  async getRoleHierarchy(roleId: string): Promise<RoleHierarchy[]> {
    try {
      const response = await apiClient.get<RoleHierarchy[]>(`/rbac/roles/${roleId}/hierarchy`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to fetch role hierarchy:', error);
      return [];
    }
  }

  /**
   * Get inherited permissions for a role
   */
  async getInheritedPermissions(roleId: string): Promise<string[]> {
    try {
      const response = await apiClient.get<string[]>(`/rbac/roles/${roleId}/inherited-permissions`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to fetch inherited permissions:', error);
      return [];
    }
  }

  /**
   * Validate role configuration
   */
  async validateRole(role: RBACRole): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];

    // Check required fields
    if (!role.name) errors.push('Role name is required');
    if (!role.description) errors.push('Role description is required');
    if (!role.permissions || role.permissions.length === 0) {
      errors.push('Role must have at least one permission');
    }

    // Check for duplicate role names
    if (role.name) {
      const existingRoles = await this.getRoles({ search: role.name });
      const duplicate = existingRoles.roles.find(r => 
        r.name === role.name && r.id !== role.id
      );
      if (duplicate) {
        errors.push('Role name already exists');
      }
    }

    // Check permission conflicts
    if (role.permissions) {
      const duplicates = role.permissions.filter((perm, index) => 
        role.permissions.findIndex(p => p === perm) !== index
      );
      
      if (duplicates.length > 0) {
        errors.push('Duplicate permissions found');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Get role statistics
   */
  async getRoleStatistics(companyId: string): Promise<{
    totalRoles: number;
    activeRoles: number;
    systemRoles: number;
    customRoles: number;
    rolesByTier: Record<string, number>;
  }> {
    try {
      const response = await apiClient.get(`/rbac/roles/statistics?companyId=${companyId}`);
      return response.data as {
        totalRoles: number;
        activeRoles: number;
        systemRoles: number;
        customRoles: number;
        rolesByTier: Record<string, number>;
      };
    } catch (error) {
      console.error('Failed to fetch role statistics:', error);
      return {
        totalRoles: 0,
        activeRoles: 0,
        systemRoles: 0,
        customRoles: 0,
        rolesByTier: {}
      };
    }
  }

  /**
   * Cache management methods
   */
  clearRolesCache(): void {
    for (const [key] of this.cache.entries()) {
      if (key.startsWith('roles:')) {
        this.cache.delete(key);
      }
    }
  }

  clearUserRolesCache(_userId: string): void {
    // This would clear user-specific role caches
    // Implementation depends on caching strategy
  }

  clearAllCache(): void {
    this.cache.clear();
  }

  private cleanupCache(): void {
    const now = Date.now();
    for (const [key, value] of this.cache.entries()) {
      if (now - value.timestamp > this.cacheTTL) {
        this.cache.delete(key);
      }
    }
  }
}

// Export singleton instance
export const roleService = new RoleService(); 