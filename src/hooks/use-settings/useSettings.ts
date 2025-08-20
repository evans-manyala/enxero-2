import { useState, useCallback, useEffect, useMemo } from 'react';
import { useUnifiedSettingsStore } from '@/store/unified';
import { SettingsService } from '@/services/settings/settingsService';
import { RBACService } from '@/services/rbac/rbacService';
import { ApiClient } from '@/lib/api';
import { 
  Settings, 
  SettingsCategory, 
  SettingsTemplate,
  SettingsBackup,
  SettingsAuditLog,
  SettingsExport
} from '@/types/settings/settings';
import { 
  SettingsPermission, 
  ExtendedPermissionAction as SettingsPermissionAction,
  PermissionResource as SettingsPermissionResource
} from '@/types/rbac/unifiedRBAC';
import {
  setSettings,
  updateSetting,
  setTemplates,
  setAuditLogs,
  setUserPermissions,
  setAccessControl,
  setLoading,
  setRefreshing,
  setError
} from '@/store/slices/settings/settingsSlice';

interface UseSettingsOptions {
  enableRBAC?: boolean;
  userId?: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
  enableAudit?: boolean;
  enableBackup?: boolean;
}

interface UseSettingsReturn {
  // Settings Data
  settings: Settings[];
  settingsByCategory: Record<SettingsCategory, Settings[]>;
  templates: SettingsTemplate[];
  backups: SettingsBackup[];
  auditLogs: SettingsAuditLog[];
  
  // RBAC Data
  userPermissions: SettingsPermission[];
  accessControl: Record<string, unknown> | null;
  
  // Loading States
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  
  // Settings Operations
  updateSetting: (key: string, value: unknown) => Promise<Settings>;
  updateSettings: (updates: Record<string, unknown>) => Promise<Settings[]>;
  resetSettings: (category?: SettingsCategory) => Promise<void>;
  exportSettings: () => Promise<SettingsExport>;
  importSettings: (settings: Settings[]) => Promise<Settings[]>;
  
  // Template Operations
  applyTemplate: (templateId: string) => Promise<Settings[]>;
  
  // Backup Operations
  createBackup: (description?: string) => Promise<SettingsBackup>;
  restoreBackup: (backupId: string) => Promise<Settings[]>;
  
  // Audit Operations
  getAuditLogs: (filters?: {
    startDate?: Date;
    endDate?: Date;
    action?: string;
    settingKey?: string;
    limit?: number;
  }) => Promise<SettingsAuditLog[]>;
  
  // RBAC Helper Functions
  canRead: (resource?: SettingsPermissionResource) => boolean;
  canWrite: (resource?: SettingsPermissionResource) => boolean;
  canAdmin: (resource?: SettingsPermissionResource) => boolean;
  canAudit: (resource?: SettingsPermissionResource) => boolean;
  canExport: (resource?: SettingsPermissionResource) => boolean;
  canImport: (resource?: SettingsPermissionResource) => boolean;
  hasPermission: (action: SettingsPermissionAction, resource: SettingsPermissionResource) => boolean;
  
  // Utility Functions
  getSettingValue: (key: string) => unknown;
  hasSetting: (key: string) => boolean;
  refresh: () => Promise<void>;
  clearError: () => void;
}

export function useSettings(
  companyId: string, 
  category?: SettingsCategory,
  options?: UseSettingsOptions
): UseSettingsReturn {
  const store = useUnifiedSettingsStore();
  const dispatch = store.dispatch;
  
  // Redux State - with proper type handling
  const settings = useMemo(() => (store.state as Record<string, unknown>).settings as Settings[] || [], [store.state]);
  const settingsByCategory = useMemo(() => (store.state as Record<string, unknown>).settingsByCategory as Record<SettingsCategory, Settings[]> || {}, [store.state]);
  const templates = useMemo(() => (store.state as Record<string, unknown>).templates as SettingsTemplate[] || [], [store.state]);
  const backups = useMemo(() => (store.state as Record<string, unknown>).backups as SettingsBackup[] || [], [store.state]);
  const auditLogs = useMemo(() => (store.state as Record<string, unknown>).auditLogs as SettingsAuditLog[] || [], [store.state]);
  const userPermissions = useMemo(() => (store.state as Record<string, unknown>).userPermissions as SettingsPermission[] || [], [store.state]);
  const accessControl = useMemo(() => (store.state as Record<string, unknown>).accessControl as Record<string, unknown> || null, [store.state]);
  const isLoading = useMemo(() => (store.state as Record<string, unknown>).isLoading as boolean || false, [store.state]);
  const isRefreshing = useMemo(() => (store.state as Record<string, unknown>).isRefreshing as boolean || false, [store.state]);
  const error = useMemo(() => (store.state as Record<string, unknown>).error as string || null, [store.state]);

  // Local State
  const [settingsService] = useState(() => new SettingsService(
    new ApiClient(),
    new RBACService()
  ));

  const { 
    enableRBAC = true, 
    userId, 
    autoRefresh = true, 
    refreshInterval = 5 * 60 * 1000,
    enableAudit = true,
    enableBackup = true
  } = options || {};

  // Load Settings
  const loadSettings = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      
      const data = await settingsService.getSettings(companyId, category, userId);
      dispatch(setSettings(data));

      // Load RBAC data if enabled
      if (enableRBAC && userId) {
        const permissions = await new RBACService().getUserPermissions(userId, companyId);
        dispatch(setUserPermissions(permissions));

        const access = await new RBACService().getAccessControl(userId, companyId);
        dispatch(setAccessControl(access));
      }

      // Load templates
      const templatesData = await settingsService.getSettingsTemplates();
      dispatch(setTemplates(templatesData));

      // Load backups if enabled
      if (enableBackup && userId) {
        // Note: This would need to be implemented in the service
        // const backupsData = await settingsService.getBackups(companyId, userId);
        // dispatch(setBackups(backupsData));
      }

      // Load audit logs if enabled
      if (enableAudit && userId) {
        const auditData = await settingsService.getAuditLogs(companyId, userId);
        dispatch(setAuditLogs(auditData));
      }
    } catch (err) {
      dispatch(setError(err instanceof Error ? err.message : 'Failed to load settings'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [companyId, category, userId, enableRBAC, enableAudit, enableBackup, dispatch, settingsService]);

  // Update Setting
  const updateSettingValue = useCallback(async (
    key: string,
    value: unknown
  ) => {
    if (!userId) {
      throw new Error('User ID required for settings updates');
    }

    try {
      dispatch(setError(null));
      const updated = await settingsService.updateSetting(companyId, key, value, userId);
      dispatch(updateSetting(updated));
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update setting';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Update Multiple Settings
  const updateSettings = useCallback(async (
    updates: Record<string, unknown>
  ) => {
    if (!userId) {
      throw new Error('User ID required for settings updates');
    }

    try {
      dispatch(setError(null));
      const updatedSettings = await settingsService.updateSettings(companyId, updates, userId);
      updatedSettings.forEach(setting => dispatch(updateSetting(setting)));
      return updatedSettings;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update settings';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Reset Settings
  const resetSettings = useCallback(async (
    category?: SettingsCategory
  ) => {
    try {
      dispatch(setError(null));
      await settingsService.resetSettings(companyId, category, userId);
      await loadSettings(); // Reload settings after reset
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to reset settings';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService, loadSettings]);

  // Export Settings
  const exportSettings = useCallback(async () => {
    if (!userId) {
      throw new Error('User ID required for settings export');
    }

    try {
      dispatch(setError(null));
      return await settingsService.exportSettings(companyId, userId);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to export settings';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Import Settings
  const importSettings = useCallback(async (
    settings: Settings[]
  ) => {
    if (!userId) {
      throw new Error('User ID required for settings import');
    }

    try {
      dispatch(setError(null));
      const importedSettings = await settingsService.importSettings(companyId, settings, userId);
      dispatch(setSettings(importedSettings));
      return importedSettings;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to import settings';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Apply Template
  const applyTemplate = useCallback(async (
    templateId: string
  ) => {
    if (!userId) {
      throw new Error('User ID required for template application');
    }

    try {
      dispatch(setError(null));
      const appliedSettings = await settingsService.applyTemplate(companyId, templateId, userId);
      dispatch(setSettings(appliedSettings));
      return appliedSettings;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to apply template';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Create Backup
  const createBackup = useCallback(async (
    description?: string
  ) => {
    if (!userId) {
      throw new Error('User ID required for backup creation');
    }

    try {
      dispatch(setError(null));
      const backup = await settingsService.createBackup(companyId, userId, description);
      // Note: This would need to be implemented in the store
      // dispatch(addBackup(backup));
      return backup;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create backup';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Restore Backup
  const restoreBackup = useCallback(async (
    backupId: string
  ) => {
    if (!userId) {
      throw new Error('User ID required for backup restoration');
    }

    try {
      dispatch(setError(null));
      const restoredSettings = await settingsService.restoreBackup(companyId, backupId, userId);
      dispatch(setSettings(restoredSettings));
      return restoredSettings;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to restore backup';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Get Audit Logs
  const getAuditLogs = useCallback(async (
    filters?: {
      startDate?: Date;
      endDate?: Date;
      action?: string;
      settingKey?: string;
      limit?: number;
    }
  ) => {
    if (!userId) {
      throw new Error('User ID required for audit log access');
    }

    try {
      dispatch(setError(null));
      const auditData = await settingsService.getAuditLogs(companyId, userId, filters);
      dispatch(setAuditLogs(auditData));
      return auditData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load audit logs';
      dispatch(setError(errorMessage));
      throw err;
    }
  }, [companyId, userId, dispatch, settingsService]);

  // Utility Functions
  const getSettingValue = useCallback((key: string): unknown => {
    const setting = Object.values(settings).find((s) => s && typeof s === 'object' && 'key' in s && (s as unknown as Record<string, unknown>).key === key);
    return setting && typeof setting === 'object' && 'value' in setting ? (setting as unknown as Record<string, unknown>).value : undefined;
  }, [settings]);

  const hasSetting = useCallback((key: string): boolean => {
    return Object.values(settings).some((s) => s && typeof s === 'object' && 'key' in s && (s as unknown as Record<string, unknown>).key === key);
  }, [settings]);

  const clearError = useCallback(() => {
    dispatch(setError(null));
  }, [dispatch]);

  // RBAC Helper Functions
  const canRead = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canRead as boolean || false;
  }, [enableRBAC, accessControl]);

  const canWrite = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canWrite as boolean || false;
  }, [enableRBAC, accessControl]);

  const canAdmin = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canAdmin as boolean || false;
  }, [enableRBAC, accessControl]);

  const canAudit = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canAudit as boolean || false;
  }, [enableRBAC, accessControl]);

  const canExport = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canExport as boolean || false;
  }, [enableRBAC, accessControl]);

  const canImport = useCallback((_resource?: SettingsPermissionResource): boolean => {
    if (!enableRBAC || !accessControl) return true;
    return (accessControl as Record<string, unknown>).canImport as boolean || false;
  }, [enableRBAC, accessControl]);

  const hasPermission = useCallback((
    action: SettingsPermissionAction,
    resource: SettingsPermissionResource
  ): boolean => {
    if (!enableRBAC || !userPermissions) return true;
    return userPermissions.some((permission) => 
      permission && typeof permission === 'object' && 
      'action' in permission && 'resource' in permission && 'isActive' in permission &&
      (permission as unknown as Record<string, unknown>).action === action && 
      (permission as unknown as Record<string, unknown>).resource === resource &&
      (permission as unknown as Record<string, unknown>).isActive
    );
  }, [enableRBAC, userPermissions]);

  // Initial Load
  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  // Auto-refresh if enabled
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      dispatch(setRefreshing(true));
      loadSettings().finally(() => dispatch(setRefreshing(false)));
    }, refreshInterval);
    
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, loadSettings, dispatch]);

  return {
    // Settings Data
    settings: Object.values(settings),
    settingsByCategory,
    templates,
    backups,
    auditLogs,
    
    // RBAC Data
    userPermissions,
    accessControl,
    
    // Loading States
    isLoading,
    isRefreshing,
    error,
    
    // Settings Operations
    updateSetting: updateSettingValue,
    updateSettings,
    resetSettings,
    exportSettings,
    importSettings,
    
    // Template Operations
    applyTemplate,
    
    // Backup Operations
    createBackup,
    restoreBackup,
    
    // Audit Operations
    getAuditLogs,
    
    // RBAC Helper Functions
    canRead,
    canWrite,
    canAdmin,
    canAudit,
    canExport,
    canImport,
    hasPermission,
    
    // Utility Functions
    getSettingValue,
    hasSetting,
    refresh: loadSettings,
    clearError
  };
} 