import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RBACRole, UserRoleAssignment, RoleHierarchy, TemporaryRole } from '@/types/rbac/unifiedRBAC';

interface RoleState {
  roles: RBACRole[];
  userRoles: UserRoleAssignment[];
  roleHierarchy: RoleHierarchy[];
  temporaryRoles: TemporaryRole[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastUpdated: number;
  cacheExpiry: number;
  roleAssignments: Record<string, UserRoleAssignment[]>;
  roleStatistics: {
    totalRoles: number;
    activeRoles: number;
    systemRoles: number;
    customRoles: number;
    totalAssignments: number;
    activeAssignments: number;
  };
}

const initialState: RoleState = {
  roles: [],
  userRoles: [],
  roleHierarchy: [],
  temporaryRoles: [],
  isLoading: false,
  isRefreshing: false,
  error: null,
  lastUpdated: 0,
  cacheExpiry: 10 * 60 * 1000, // 10 minutes
  roleAssignments: {},
  roleStatistics: {
    totalRoles: 0,
    activeRoles: 0,
    systemRoles: 0,
    customRoles: 0,
    totalAssignments: 0,
    activeAssignments: 0
  }
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    // Set all roles
    setRoles: (state, action: PayloadAction<RBACRole[]>) => {
      state.roles = action.payload;
      state.lastUpdated = Date.now();
      state.error = null;
      // Update statistics
      state.roleStatistics = {
        totalRoles: action.payload.length,
        activeRoles: action.payload.filter(r => r.isActive).length,
        systemRoles: action.payload.filter(r => r.isSystem).length,
        customRoles: action.payload.filter(r => !r.isSystem).length,
        totalAssignments: state.userRoles.length,
        activeAssignments: state.userRoles.filter(ur => ur.isActive).length
      };
    },

    // Set user roles
    setUserRoles: (state, action: PayloadAction<UserRoleAssignment[]>) => {
      state.userRoles = action.payload;
      state.lastUpdated = Date.now();
      // Update statistics
      state.roleStatistics.totalAssignments = action.payload.length;
      state.roleStatistics.activeAssignments = action.payload.filter(ur => ur.isActive).length;
    },

    // Add user role assignment
    addUserRole: (state, action: PayloadAction<UserRoleAssignment>) => {
      state.userRoles.push(action.payload);
      state.lastUpdated = Date.now();
      state.roleStatistics.totalAssignments++;
      if (action.payload.isActive) {
        state.roleStatistics.activeAssignments++;
      }
    },

    // Remove user role assignment
    removeUserRole: (state, action: PayloadAction<{ 
      userId: string; 
      roleId: string;
      companyId?: string;
    }>) => {
      const { userId, roleId } = action.payload;
      const index = state.userRoles.findIndex(ur => 
        ur.userId === userId && 
        ur.roleId === roleId
      );
      
      if (index !== -1) {
        const wasActive = state.userRoles[index].isActive;
        state.userRoles.splice(index, 1);
        state.roleStatistics.totalAssignments--;
        if (wasActive) {
          state.roleStatistics.activeAssignments--;
        }
        state.lastUpdated = Date.now();
      }
    },

    // Update user role assignment
    updateUserRole: (state, action: PayloadAction<{
      userId: string;
      roleId: string;
      updates: Partial<UserRoleAssignment>;
    }>) => {
      const { userId, roleId, updates } = action.payload;
      const userRole = state.userRoles.find(ur => 
        ur.userId === userId && ur.roleId === roleId
      );
      
      if (userRole) {
        const wasActive = userRole.isActive;
        Object.assign(userRole, updates);
        const isActive = userRole.isActive;
        
        if (wasActive !== isActive) {
          if (isActive) {
            state.roleStatistics.activeAssignments++;
          } else {
            state.roleStatistics.activeAssignments--;
          }
        }
        state.lastUpdated = Date.now();
      }
    },

    // Set role hierarchy
    setRoleHierarchy: (state, action: PayloadAction<RoleHierarchy[]>) => {
      state.roleHierarchy = action.payload;
      state.lastUpdated = Date.now();
    },

    // Add role hierarchy
    addRoleHierarchy: (state, action: PayloadAction<RoleHierarchy>) => {
      state.roleHierarchy.push(action.payload);
      state.lastUpdated = Date.now();
    },

    // Set temporary roles
    setTemporaryRoles: (state, action: PayloadAction<TemporaryRole[]>) => {
      state.temporaryRoles = action.payload;
      state.lastUpdated = Date.now();
    },

    // Add temporary role
    addTemporaryRole: (state, action: PayloadAction<TemporaryRole>) => {
      state.temporaryRoles.push(action.payload);
      state.lastUpdated = Date.now();
    },

    // Update temporary role
    updateTemporaryRole: (state, action: PayloadAction<{
      id: string;
      updates: Partial<TemporaryRole>;
    }>) => {
      const { id, updates } = action.payload;
      const tempRole = state.temporaryRoles.find(tr => tr.id === id);
      if (tempRole) {
        Object.assign(tempRole, updates);
        state.lastUpdated = Date.now();
      }
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },

    // Set refreshing state
    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.isRefreshing = action.payload;
    },

    // Set error state
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
      state.isRefreshing = false;
    },

    // Update role
    updateRole: (state, action: PayloadAction<{
      roleId: string;
      updates: Partial<RBACRole>;
    }>) => {
      const { roleId, updates } = action.payload;
      const role = state.roles.find(r => r.id === roleId);
      if (role) {
        Object.assign(role, updates);
        state.lastUpdated = Date.now();
        // Update statistics
        state.roleStatistics = {
          totalRoles: state.roles.length,
          activeRoles: state.roles.filter(r => r.isActive).length,
          systemRoles: state.roles.filter(r => r.isSystem).length,
          customRoles: state.roles.filter(r => !r.isSystem).length,
          totalAssignments: state.userRoles.length,
          activeAssignments: state.userRoles.filter(ur => ur.isActive).length
        };
      }
    },

    // Add new role
    addRole: (state, action: PayloadAction<RBACRole>) => {
      state.roles.push(action.payload);
      state.lastUpdated = Date.now();
      // Update statistics
      state.roleStatistics = {
        totalRoles: state.roles.length,
        activeRoles: state.roles.filter(r => r.isActive).length,
        systemRoles: state.roles.filter(r => r.isSystem).length,
        customRoles: state.roles.filter(r => !r.isSystem).length,
        totalAssignments: state.userRoles.length,
        activeAssignments: state.userRoles.filter(ur => ur.isActive).length
      };
    },

    // Remove role
    removeRole: (state, action: PayloadAction<string>) => {
      const roleId = action.payload;
      state.roles = state.roles.filter(r => r.id !== roleId);
      state.lastUpdated = Date.now();
      // Update statistics
      state.roleStatistics = {
        totalRoles: state.roles.length,
        activeRoles: state.roles.filter(r => r.isActive).length,
        systemRoles: state.roles.filter(r => r.isSystem).length,
        customRoles: state.roles.filter(r => !r.isSystem).length,
        totalAssignments: state.userRoles.length,
        activeAssignments: state.userRoles.filter(ur => ur.isActive).length
      };
    },

    // Set role assignments by company
    setRoleAssignments: (state, action: PayloadAction<{
      companyId: string;
      assignments: UserRoleAssignment[];
    }>) => {
      const { companyId, assignments } = action.payload;
      state.roleAssignments[companyId] = assignments;
      state.lastUpdated = Date.now();
    },

    // Clear role assignments
    clearRoleAssignments: (state, action: PayloadAction<string>) => {
      const companyId = action.payload;
      delete state.roleAssignments[companyId];
    },

    // Update role statistics
    updateRoleStatistics: (state, action: PayloadAction<Partial<RoleState['roleStatistics']>>) => {
      state.roleStatistics = { ...state.roleStatistics, ...action.payload };
    },

    // Reset state
    resetRoles: (_state) => {
      return { ...initialState };
    }
  }
});

export const {
  setRoles,
  setUserRoles,
  addUserRole,
  removeUserRole,
  updateUserRole,
  setRoleHierarchy,
  addRoleHierarchy,
  setTemporaryRoles,
  addTemporaryRole,
  updateTemporaryRole,
  setLoading,
  setRefreshing,
  setError,
  updateRole,
  addRole,
  removeRole,
  setRoleAssignments,
  clearRoleAssignments,
  updateRoleStatistics,
  resetRoles
} = roleSlice.actions;

// Selectors
export const selectRoles = (state: { role: RoleState }) => state.role.roles;
export const selectUserRoles = (state: { role: RoleState }) => state.role.userRoles;
export const selectRoleHierarchy = (state: { role: RoleState }) => state.role.roleHierarchy;
export const selectTemporaryRoles = (state: { role: RoleState }) => state.role.temporaryRoles;
export const selectRoleLoading = (state: { role: RoleState }) => state.role.isLoading;
export const selectRoleRefreshing = (state: { role: RoleState }) => state.role.isRefreshing;
export const selectRoleError = (state: { role: RoleState }) => state.role.error;
export const selectRoleLastUpdated = (state: { role: RoleState }) => state.role.lastUpdated;
export const selectRoleAssignments = (state: { role: RoleState }) => state.role.roleAssignments;
export const selectRoleStatistics = (state: { role: RoleState }) => state.role.roleStatistics;

// Helper selectors
export const selectActiveRoles = (state: { role: RoleState }) => {
  return state.role.roles.filter(role => role.isActive);
};

export const selectSystemRoles = (state: { role: RoleState }) => {
  return state.role.roles.filter(role => role.isSystem);
};

export const selectCustomRoles = (state: { role: RoleState }) => {
  return state.role.roles.filter(role => !role.isSystem);
};

export const selectRoleById = (roleId: string) => 
  (state: { role: RoleState }) => {
    return state.role.roles.find(r => r.id === roleId);
  };

export const selectUserRolesByCompany = (userId: string, _companyId: string) => 
  (state: { role: RoleState }) => {
    return state.role.userRoles.filter(ur => 
      ur.userId === userId
    );
  };

export const selectActiveUserRoles = (state: { role: RoleState }) => {
  return state.role.userRoles.filter(ur => ur.isActive);
};

export const selectRoleAssignmentsByCompany = (companyId: string) => 
  (state: { role: RoleState }) => {
    return state.role.roleAssignments[companyId] || [];
  };

export const selectActiveTemporaryRoles = (state: { role: RoleState }) => {
  return state.role.temporaryRoles.filter(tr => tr.isActive);
};

export default roleSlice.reducer; 