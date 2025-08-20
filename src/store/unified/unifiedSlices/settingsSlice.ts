// Unified Settings Slice
// Consolidates settings-related state management patterns

import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Settings, SettingsCategory, SettingsTemplate, SettingsBackup } from '@/types/settings/settings';

// ============================================================================
// ASYNC THUNKS
// ============================================================================

export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (category: SettingsCategory | undefined, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const url = category ? `/api/settings?category=${category}` : '/api/settings';
      const response = await fetch(url);
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch settings');
    }
  }
);

export const updateSetting = createAsyncThunk(
  'settings/updateSetting',
  async ({ key, value }: { key: string; value: unknown }, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/settings/${key}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update setting');
    }
  }
);

export const fetchTemplates = createAsyncThunk(
  'settings/fetchTemplates',
  async (_, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/settings/templates');
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch templates');
    }
  }
);

export const fetchBackups = createAsyncThunk(
  'settings/fetchBackups',
  async (_, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/settings/backups');
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch backups');
    }
  }
);

// ============================================================================
// STATE INTERFACE
// ============================================================================

interface SettingsState {
  settings: Settings[];
  templates: SettingsTemplate[];
  backups: SettingsBackup[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  filters: {
    category: SettingsCategory | '';
    search: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialState: SettingsState = {
  settings: [],
  templates: [],
  backups: [],
  isLoading: false,
  isRefreshing: false,
  error: null,
  filters: {
    category: '',
    search: '',
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
};

// ============================================================================
// SLICE DEFINITION
// ============================================================================

export const unifiedSettingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Basic state setters
    setSettings: (state, action: PayloadAction<Settings[]>) => {
      state.settings = action.payload;
    },
    setTemplates: (state, action: PayloadAction<SettingsTemplate[]>) => {
      state.templates = action.payload;
    },
    setBackups: (state, action: PayloadAction<SettingsBackup[]>) => {
      state.backups = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.isRefreshing = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    // Filter actions
    setCategoryFilter: (state, action: PayloadAction<SettingsCategory | ''>) => {
      state.filters.category = action.payload;
      state.pagination.page = 1;
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.pagination.page = 1;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    
    // Pagination actions
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },
    setTotal: (state, action: PayloadAction<number>) => {
      state.pagination.total = action.payload;
    },
    
    // Settings CRUD actions
    addSetting: (state, action: PayloadAction<Settings>) => {
      state.settings.unshift(action.payload);
    },
    updateSettingInList: (state, action: PayloadAction<Settings>) => {
      const index = state.settings.findIndex(s => s.key === action.payload.key);
      if (index !== -1) {
        state.settings[index] = action.payload;
      }
    },
    removeSetting: (state, action: PayloadAction<string>) => {
      state.settings = state.settings.filter(s => s.key !== action.payload);
    },
    
    // Template actions
    addTemplate: (state, action: PayloadAction<SettingsTemplate>) => {
      state.templates.unshift(action.payload);
    },
    updateTemplate: (state, action: PayloadAction<SettingsTemplate>) => {
      const index = state.templates.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.templates[index] = action.payload;
      }
    },
    removeTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter(t => t.id !== action.payload);
    },
    
    // Backup actions
    addBackup: (state, action: PayloadAction<SettingsBackup>) => {
      state.backups.unshift(action.payload);
    },
    updateBackup: (state, action: PayloadAction<SettingsBackup>) => {
      const index = state.backups.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.backups[index] = action.payload;
      }
    },
    removeBackup: (state, action: PayloadAction<string>) => {
      state.backups = state.backups.filter(b => b.id !== action.payload);
    },
    
    // Reset actions
    resetSettingsState: (_state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    // Fetch settings
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.settings = action.payload;
        state.error = null;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Update setting
    builder
      .addCase(updateSetting.pending, (state) => {
        state.isRefreshing = true;
        state.error = null;
      })
      .addCase(updateSetting.fulfilled, (state, action) => {
        state.isRefreshing = false;
        const index = state.settings.findIndex(s => s.key === action.payload.key);
        if (index !== -1) {
          state.settings[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateSetting.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.payload as string;
      });
    
    // Fetch templates
    builder
      .addCase(fetchTemplates.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTemplates.fulfilled, (state, action) => {
        state.isLoading = false;
        state.templates = action.payload;
        state.error = null;
      })
      .addCase(fetchTemplates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
    
    // Fetch backups
    builder
      .addCase(fetchBackups.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBackups.fulfilled, (state, action) => {
        state.isLoading = false;
        state.backups = action.payload;
        state.error = null;
      })
      .addCase(fetchBackups.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// ============================================================================
// EXPORTS
// ============================================================================

export const {
  setSettings,
  setTemplates,
  setBackups,
  setLoading,
  setRefreshing,
  setError,
  setCategoryFilter,
  setSearchFilter,
  clearFilters,
  setPage,
  setLimit,
  setTotal,
  addSetting,
  updateSettingInList,
  removeSetting,
  addTemplate,
  updateTemplate,
  removeTemplate,
  addBackup,
  updateBackup,
  removeBackup,
  resetSettingsState,
} = unifiedSettingsSlice.actions;

export default unifiedSettingsSlice.reducer; 