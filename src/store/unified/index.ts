// Unified Store Management System
// Consolidates Redux and Zustand patterns into a single, type-safe solution

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Import unified state management functions
import {
  createUnifiedStateManager,
  createUnifiedZustandStore,
  createUnifiedReduxSlice,
} from './unifiedStateManager';

// ============================================================================
// REDUX SLICES
// ============================================================================

// Property Slice
export const unifiedPropertySlice = createSlice({
  name: 'property',
  initialState: {
    properties: [] as Record<string, unknown>[],
    currentProperty: null as Record<string, unknown> | null,
    isLoading: false,
    error: null as string | null,
  },
  reducers: {
    setProperties: (state, action: PayloadAction<Record<string, unknown>[]>) => {
      state.properties = action.payload;
    },
    setCurrentProperty: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.currentProperty = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addProperty: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.properties.push(action.payload);
    },
    updateProperty: (state, action: PayloadAction<{ id: string; property: Record<string, unknown> }>) => {
      const index = state.properties.findIndex((p: Record<string, unknown>) => (p as Record<string, unknown>).id === action.payload.id);
      if (index !== -1) {
        state.properties[index] = { ...state.properties[index], ...action.payload.property };
      }
    },
    deleteProperty: (state, action: PayloadAction<string>) => {
      state.properties = state.properties.filter((p: Record<string, unknown>) => (p as Record<string, unknown>).id !== action.payload);
    },
  },
});

// User Slice
export const unifiedUserSlice = createSlice({
  name: 'user',
  initialState: {
    users: [] as Record<string, unknown>[],
    currentUser: null as Record<string, unknown> | null,
    isLoading: false,
    error: null as string | null,
  },
  reducers: {
    setUsers: (state, action: PayloadAction<Record<string, unknown>[]>) => {
      state.users = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.currentUser = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addUser: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<{ id: string; user: Record<string, unknown> }>) => {
      const index = state.users.findIndex((u: Record<string, unknown>) => (u as Record<string, unknown>).id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload.user };
      }
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((u: Record<string, unknown>) => (u as Record<string, unknown>).id !== action.payload);
    },
  },
});

// Settings Slice
export const unifiedSettingsSlice = createSlice({
  name: 'settings',
  initialState: {
    settings: [] as Record<string, unknown>[],
    templates: [] as Record<string, unknown>[],
    backups: [] as Record<string, unknown>[],
    isLoading: false,
    error: null as string | null,
  },
  reducers: {
    setSettings: (state, action: PayloadAction<Record<string, unknown>[]>) => {
      state.settings = action.payload;
    },
    setTemplates: (state, action: PayloadAction<Record<string, unknown>[]>) => {
      state.templates = action.payload;
    },
    setBackups: (state, action: PayloadAction<Record<string, unknown>[]>) => {
      state.backups = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addSetting: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.settings.push(action.payload);
    },
    updateSetting: (state, action: PayloadAction<{ id: string; setting: Record<string, unknown> }>) => {
      const index = state.settings.findIndex((s: Record<string, unknown>) => (s as Record<string, unknown>).id === action.payload.id);
      if (index !== -1) {
        state.settings[index] = { ...state.settings[index], ...action.payload.setting };
      }
    },
    deleteSetting: (state, action: PayloadAction<string>) => {
      state.settings = state.settings.filter((s: Record<string, unknown>) => (s as Record<string, unknown>).id !== action.payload);
    },
    addTemplate: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.templates.push(action.payload);
    },
    updateTemplate: (state, action: PayloadAction<{ id: string; template: Record<string, unknown> }>) => {
      const index = state.templates.findIndex((t: Record<string, unknown>) => (t as Record<string, unknown>).id === action.payload.id);
      if (index !== -1) {
        state.templates[index] = { ...state.templates[index], ...action.payload.template };
      }
    },
    removeTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter((t: Record<string, unknown>) => (t as Record<string, unknown>).id !== action.payload);
    },
    addBackup: (state, action: PayloadAction<Record<string, unknown>>) => {
      state.backups.push(action.payload);
    },
    updateBackup: (state, action: PayloadAction<{ id: string; backup: Record<string, unknown> }>) => {
      const index = state.backups.findIndex((b: Record<string, unknown>) => (b as Record<string, unknown>).id === action.payload.id);
      if (index !== -1) {
        state.backups[index] = { ...state.backups[index], ...action.payload.backup };
      }
    },
    removeBackup: (state, action: PayloadAction<string>) => {
      state.backups = state.backups.filter((b: Record<string, unknown>) => (b as Record<string, unknown>).id !== action.payload);
    },
    resetSettingsState: (state) => {
      state.settings = [];
      state.templates = [];
      state.backups = [];
      state.isLoading = false;
      state.error = null;
    },
  },
});

// ============================================================================
// UNIFIED STORE CONFIGURATION
// ============================================================================

// Property Store
export const useUnifiedPropertyStore = createUnifiedStateManager({
  name: 'property',
  initialState: {
    properties: [] as Record<string, unknown>[],
    currentProperty: null as Record<string, unknown> | null,
    isLoading: false,
    error: null as string | null,
  },
  persist: true,
  devtools: true,
  persistKey: 'property-store',
});

// User Store
export const useUnifiedUserStore = createUnifiedStateManager({
  name: 'user',
  initialState: {
    users: [] as Record<string, unknown>[],
    currentUser: null as Record<string, unknown> | null,
    isLoading: false,
    error: null as string | null,
  },
  persist: true,
  devtools: true,
  persistKey: 'user-store',
});

// Settings Store
export const useUnifiedSettingsStore = createUnifiedStateManager({
  name: 'settings',
  initialState: {
    settings: [] as Record<string, unknown>[],
    templates: [] as Record<string, unknown>[],
    backups: [] as Record<string, unknown>[],
    isLoading: false,
    error: null as string | null,
  },
  persist: true,
  devtools: true,
  persistKey: 'settings-store',
});

// ============================================================================
// ZUSTAND STORES
// ============================================================================

// Export Zustand stores for backward compatibility and direct usage
export { usePropertyStore } from '@/types/state/zustand-property';
export { useTenantStore } from '@/types/state/zustand-tenant';
export { useParkingStore } from '@/types/state/zustand-parking';
export { useVehicleStore } from '@/types/state/zustand-vehicle';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Create a unified store with both Redux and Zustand capabilities
export function createUnifiedStore<T extends Record<string, unknown>>(
  config: {
    name: string;
    initialState: T;
    persist?: boolean;
    devtools?: boolean;
    persistKey?: string;
    enableRedux?: boolean;
    enableZustand?: boolean;
  }
) {
  return createUnifiedStateManager(config);
}

// Create a Zustand-only store
export function createZustandStore<T extends Record<string, unknown>>(
  config: {
    name: string;
    initialState: T;
    persist?: boolean;
    devtools?: boolean;
    persistKey?: string;
  }
) {
  return createUnifiedZustandStore(config);
}

// Create a Redux-only slice
export function createReduxSlice<T>(
  config: {
    name: string;
    initialState: T;
    reducers: Record<string, (state: T, action: unknown) => void>;
    extraReducers?: Record<string, (state: T, action: unknown) => void>;
  }
) {
  return createUnifiedReduxSlice(config);
} 