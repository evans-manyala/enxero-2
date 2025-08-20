import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SimpleAuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  timestamp: Date;
  success: boolean;
  details?: string;
}

interface SimpleAuditState {
  logs: SimpleAuditLog[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: number;
}

const initialState: SimpleAuditState = {
  logs: [],
  isLoading: false,
  error: null,
  lastUpdated: 0
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    // Set audit logs
    setAuditLogs: (state, action: PayloadAction<SimpleAuditLog[]>) => {
      state.logs = action.payload;
      state.lastUpdated = Date.now();
      state.error = null;
    },

    // Add audit log
    addAuditLog: (state, action: PayloadAction<SimpleAuditLog>) => {
      state.logs.unshift(action.payload);
      state.lastUpdated = Date.now();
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

    // Clear audit logs
    clearAuditLogs: (state) => {
      state.logs = [];
      state.lastUpdated = Date.now();
    },

    // Remove audit log entry
    removeAuditLog: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.logs = state.logs.filter(log => log.id !== id);
      state.lastUpdated = Date.now();
    },

    // Reset state
    resetAudit: (_state) => {
      return { ...initialState };
    }
  }
});

export const {
  setAuditLogs,
  addAuditLog,
  setLoading,
  setError,
  clearAuditLogs,
  removeAuditLog,
  resetAudit
} = auditSlice.actions;

// Selectors
export const selectAuditLogs = (state: { audit: SimpleAuditState }) => state.audit.logs;
export const selectAuditLoading = (state: { audit: SimpleAuditState }) => state.audit.isLoading;
export const selectAuditError = (state: { audit: SimpleAuditState }) => state.audit.error;
export const selectAuditLastUpdated = (state: { audit: SimpleAuditState }) => state.audit.lastUpdated;

// Helper selectors
export const selectRecentAuditLogs = (hours: number = 24) => 
  (state: { audit: SimpleAuditState }) => {
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);
    return state.audit.logs.filter(log => log.timestamp > cutoff);
  };

export const selectFailedAuditLogs = (state: { audit: SimpleAuditState }) => {
  return state.audit.logs.filter(log => !log.success);
};

export const selectAuditLogById = (id: string) => 
  (state: { audit: SimpleAuditState }) => {
    return state.audit.logs.find(log => log.id === id);
  };

export default auditSlice.reducer; 