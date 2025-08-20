import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SimplePermissionState {
  permissions: string[];
  userPermissions: string[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: number;
}

const initialState: SimplePermissionState = {
  permissions: [],
  userPermissions: [],
  isLoading: false,
  error: null,
  lastUpdated: 0
};

const permissionSlice = createSlice({
  name: 'permission',
  initialState,
  reducers: {
    // Set all permissions
    setPermissions: (state, action: PayloadAction<string[]>) => {
      state.permissions = action.payload;
      state.lastUpdated = Date.now();
      state.error = null;
    },

    // Set user-specific permissions
    setUserPermissions: (state, action: PayloadAction<string[]>) => {
      state.userPermissions = action.payload;
      state.lastUpdated = Date.now();
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },

    // Set error state
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },

    // Clear permissions
    clearPermissions: (state) => {
      state.permissions = [];
      state.userPermissions = [];
      state.lastUpdated = 0;
      state.error = null;
    },

    // Add single permission
    addPermission: (state, action: PayloadAction<string>) => {
      if (!state.permissions.includes(action.payload)) {
        state.permissions.push(action.payload);
        state.lastUpdated = Date.now();
      }
    },

    // Remove single permission
    removePermission: (state, action: PayloadAction<string>) => {
      state.permissions = state.permissions.filter(p => p !== action.payload);
      state.userPermissions = state.userPermissions.filter(p => p !== action.payload);
      state.lastUpdated = Date.now();
    },

    // Reset state
    resetPermissions: (_state) => {
      return { ...initialState };
    }
  }
});

export const {
  setPermissions,
  setUserPermissions,
  setLoading,
  setError,
  clearPermissions,
  addPermission,
  removePermission,
  resetPermissions
} = permissionSlice.actions;

// Selectors
export const selectPermissions = (state: { permission: SimplePermissionState }) => state.permission.permissions;
export const selectUserPermissions = (state: { permission: SimplePermissionState }) => state.permission.userPermissions;
export const selectPermissionLoading = (state: { permission: SimplePermissionState }) => state.permission.isLoading;
export const selectPermissionError = (state: { permission: SimplePermissionState }) => state.permission.error;
export const selectPermissionLastUpdated = (state: { permission: SimplePermissionState }) => state.permission.lastUpdated;

// Helper selectors
export const selectHasPermission = (permission: string) => 
  (state: { permission: SimplePermissionState }) => {
    return state.permission.userPermissions.includes(permission);
  };

export const selectHasAnyPermission = (permissions: string[]) => 
  (state: { permission: SimplePermissionState }) => {
    return permissions.some(permission => 
      state.permission.userPermissions.includes(permission)
    );
  };

export const selectHasAllPermissions = (permissions: string[]) => 
  (state: { permission: SimplePermissionState }) => {
    return permissions.every(permission => 
      state.permission.userPermissions.includes(permission)
    );
  };

export default permissionSlice.reducer; 