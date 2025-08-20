import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  Settings, 
  SettingsCategory, 
  SettingsGroup,
  SettingsTemplate,
  SettingsBackup,
  SettingsAuditLog
} from '@/types/settings/settings';
import { 
  SettingsPermission
} from '@/types/rbac/unifiedRBAC';

interface SettingsState {
  settings: Record<string, Settings>;
  settingsByCategory: Record<SettingsCategory, Settings[]>;
  settingsGroups: SettingsGroup[];
  templates: SettingsTemplate[];
  backups: SettingsBackup[];
  auditLogs: SettingsAuditLog[];
  userPermissions: SettingsPermission[];
  accessControl: Record<string, unknown> | null;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastUpdated: number;
  selectedCategory: SettingsCategory | null;
  searchQuery: string;
  filters: {
    category?: SettingsCategory;
    isSystem?: boolean;
    isRequired?: boolean;
    subscriptionTier?: string;
  };
}

const initialState: SettingsState = {
  settings: {},
  settingsByCategory: {} as Record<SettingsCategory, Settings[]>,
  settingsGroups: [],
  templates: [],
  backups: [],
  auditLogs: [],
  userPermissions: [],
  accessControl: null,
  isLoading: false,
  isRefreshing: false,
  error: null,
  lastUpdated: 0,
  selectedCategory: null,
  searchQuery: '',
  filters: {}
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Settings Management
    setSettings: (state, action: PayloadAction<Settings[]>) => {
      action.payload.forEach(setting => {
        state.settings[setting.key] = setting;
        if (!state.settingsByCategory[setting.category]) {
          state.settingsByCategory[setting.category] = [];
        }
        const existingIndex = state.settingsByCategory[setting.category]
          .findIndex(s => s.key === setting.key);
        if (existingIndex >= 0) {
          state.settingsByCategory[setting.category][existingIndex] = setting;
        } else {
          state.settingsByCategory[setting.category].push(setting);
        }
      });
      state.lastUpdated = Date.now();
    },

    updateSetting: (state, action: PayloadAction<Settings>) => {
      state.settings[action.payload.key] = action.payload;
      // Update in category array
      const category = action.payload.category;
      const existingIndex = state.settingsByCategory[category]
        ?.findIndex(s => s.key === action.payload.key);
      if (existingIndex >= 0) {
        state.settingsByCategory[category][existingIndex] = action.payload;
      }
      state.lastUpdated = Date.now();
    },

    removeSetting: (state, action: PayloadAction<string>) => {
      const setting = state.settings[action.payload];
      if (setting) {
        delete state.settings[action.payload];
        // Remove from category array
        const category = setting.category;
        state.settingsByCategory[category] = state.settingsByCategory[category]
          .filter(s => s.key !== action.payload);
      }
      state.lastUpdated = Date.now();
    },

    // Settings Groups
    setSettingsGroups: (state, action: PayloadAction<SettingsGroup[]>) => {
      state.settingsGroups = action.payload;
    },

    updateSettingsGroup: (state, action: PayloadAction<SettingsGroup>) => {
      const index = state.settingsGroups.findIndex(g => g.id === action.payload.id);
      if (index >= 0) {
        state.settingsGroups[index] = action.payload;
      }
    },

    // Templates
    setTemplates: (state, action: PayloadAction<SettingsTemplate[]>) => {
      state.templates = action.payload;
    },

    addTemplate: (state, action: PayloadAction<SettingsTemplate>) => {
      state.templates.push(action.payload);
    },

    updateTemplate: (state, action: PayloadAction<SettingsTemplate>) => {
      const index = state.templates.findIndex(t => t.id === action.payload.id);
      if (index >= 0) {
        state.templates[index] = action.payload;
      }
    },

    removeTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter(t => t.id !== action.payload);
    },

    // Backups
    setBackups: (state, action: PayloadAction<SettingsBackup[]>) => {
      state.backups = action.payload;
    },

    addBackup: (state, action: PayloadAction<SettingsBackup>) => {
      state.backups.unshift(action.payload);
    },

    removeBackup: (state, action: PayloadAction<string>) => {
      state.backups = state.backups.filter(b => b.id !== action.payload);
    },

    // Audit Logs
    setAuditLogs: (state, action: PayloadAction<SettingsAuditLog[]>) => {
      state.auditLogs = action.payload;
    },

    addAuditLog: (state, action: PayloadAction<SettingsAuditLog>) => {
      state.auditLogs.unshift(action.payload);
    },

    // RBAC Integration
    setUserPermissions: (state, action: PayloadAction<SettingsPermission[]>) => {
      state.userPermissions = action.payload;
    },

    setAccessControl: (state, action: PayloadAction<Record<string, unknown> | null>) => {
      state.accessControl = action.payload;
    },

    updateUserPermission: (state, action: PayloadAction<SettingsPermission>) => {
      const index = state.userPermissions.findIndex(p => p.id === action.payload.id);
      if (index >= 0) {
        state.userPermissions[index] = action.payload;
      } else {
        state.userPermissions.push(action.payload);
      }
    },

    removeUserPermission: (state, action: PayloadAction<string>) => {
      state.userPermissions = state.userPermissions.filter(p => p.id !== action.payload);
    },

    // UI State
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.isRefreshing = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    setSelectedCategory: (state, action: PayloadAction<SettingsCategory | null>) => {
      state.selectedCategory = action.payload;
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },

    setFilters: (state, action: PayloadAction<Partial<SettingsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    clearFilters: (state) => {
      state.filters = {};
    },

    // Reset State
    resetSettings: (state) => {
      state.settings = {};
      state.settingsByCategory = {} as Record<SettingsCategory, Settings[]>;
      state.settingsGroups = [];
      state.templates = [];
      state.backups = [];
      state.auditLogs = [];
      state.userPermissions = [];
      state.accessControl = null;
      state.selectedCategory = null;
      state.searchQuery = '';
      state.filters = {};
      state.lastUpdated = 0;
    },

    // Batch Operations
    batchUpdateSettings: (state, action: PayloadAction<Settings[]>) => {
      action.payload.forEach(setting => {
        state.settings[setting.key] = setting;
        const category = setting.category;
        if (!state.settingsByCategory[category]) {
          state.settingsByCategory[category] = [];
        }
        const existingIndex = state.settingsByCategory[category]
          .findIndex(s => s.key === setting.key);
        if (existingIndex >= 0) {
          state.settingsByCategory[category][existingIndex] = setting;
        } else {
          state.settingsByCategory[category].push(setting);
        }
      });
      state.lastUpdated = Date.now();
    }
  }
});

export const {
  setSettings,
  updateSetting,
  removeSetting,
  setSettingsGroups,
  updateSettingsGroup,
  setTemplates,
  addTemplate,
  updateTemplate,
  removeTemplate,
  setBackups,
  addBackup,
  removeBackup,
  setAuditLogs,
  addAuditLog,
  setUserPermissions,
  setAccessControl,
  updateUserPermission,
  removeUserPermission,
  setLoading,
  setRefreshing,
  setError,
  setSelectedCategory,
  setSearchQuery,
  setFilters,
  clearFilters,
  resetSettings,
  batchUpdateSettings
} = settingsSlice.actions;

export default settingsSlice.reducer;

// Selectors
export const selectSettings = (state: { settings: SettingsState }) => state.settings.settings;
export const selectSettingsByCategory = (state: { settings: SettingsState }) => state.settings.settingsByCategory;
export const selectSettingsGroups = (state: { settings: SettingsState }) => state.settings.settingsGroups;
export const selectTemplates = (state: { settings: SettingsState }) => state.settings.templates;
export const selectBackups = (state: { settings: SettingsState }) => state.settings.backups;
export const selectAuditLogs = (state: { settings: SettingsState }) => state.settings.auditLogs;
export const selectUserPermissions = (state: { settings: SettingsState }) => state.settings.userPermissions;
export const selectAccessControl = (state: { settings: SettingsState }) => state.settings.accessControl;
export const selectIsLoading = (state: { settings: SettingsState }) => state.settings.isLoading;
export const selectIsRefreshing = (state: { settings: SettingsState }) => state.settings.isRefreshing;
export const selectError = (state: { settings: SettingsState }) => state.settings.error;
export const selectSelectedCategory = (state: { settings: SettingsState }) => state.settings.selectedCategory;
export const selectSearchQuery = (state: { settings: SettingsState }) => state.settings.searchQuery;
export const selectFilters = (state: { settings: SettingsState }) => state.settings.filters;
export const selectLastUpdated = (state: { settings: SettingsState }) => state.settings.lastUpdated;

// Computed Selectors
export const selectFilteredSettings = (state: { settings: SettingsState }) => {
  const { settings, searchQuery, filters, selectedCategory } = state.settings;
  
  let filtered = Object.values(settings);
  
  // Filter by category
  if (selectedCategory) {
    filtered = filtered.filter(setting => setting.category === selectedCategory);
  }
  
  // Filter by search query
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(setting => 
      setting.key.toLowerCase().includes(query) ||
      setting.description.toLowerCase().includes(query)
    );
  }
  
  // Filter by system settings
  if (filters.isSystem !== undefined) {
    filtered = filtered.filter(setting => setting.isSystem === filters.isSystem);
  }
  
  // Filter by required settings
  if (filters.isRequired !== undefined) {
    filtered = filtered.filter(setting => setting.isRequired === filters.isRequired);
  }
  
  // Filter by subscription tier
  if (filters.subscriptionTier) {
    // TODO: Implement subscription tier filtering when requiredPermission is properly typed
    // For now, skip this filter
  }
  
  return filtered;
};

export const selectSettingsByCategoryFiltered = (state: { settings: SettingsState }) => {
  const { settingsByCategory, searchQuery, filters } = state.settings;
  
  const filtered: Record<SettingsCategory, Settings[]> = {} as Record<SettingsCategory, Settings[]>;
  
  Object.entries(settingsByCategory).forEach(([category, settings]) => {
    let categorySettings = settings;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      categorySettings = categorySettings.filter(setting => 
        setting.key.toLowerCase().includes(query) ||
        setting.description.toLowerCase().includes(query)
      );
    }
    
    // Apply other filters
    if (filters.isSystem !== undefined) {
      categorySettings = categorySettings.filter(setting => setting.isSystem === filters.isSystem);
    }
    
    if (filters.isRequired !== undefined) {
      categorySettings = categorySettings.filter(setting => setting.isRequired === filters.isRequired);
    }
    
    if (filters.subscriptionTier) {
      // TODO: Implement subscription tier filtering when requiredPermission is properly typed
      // For now, skip this filter
    }
    
    if (categorySettings.length > 0) {
      filtered[category as SettingsCategory] = categorySettings;
    }
  });
  
  return filtered;
}; 