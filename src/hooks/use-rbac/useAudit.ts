import { useState, useCallback, useEffect } from 'react';
import { auditService } from '@/services/rbac/auditService';
import { RBACPermission } from '@/types/rbac/unifiedRBAC';
import { RBACRole } from '@/types/rbac/unifiedRBAC';

export interface UseAuditOptions {
  companyId: string;
  userId: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
}

export interface UseAuditReturn {
  permissionHistory: unknown[];
  roleHistory: unknown[];
  auditStatistics: unknown;
  logPermissionChange: (params: {
    targetUserId: string;
    action: 'grant' | 'revoke' | 'modify';
    permissions: RBACPermission[];
    reason?: string;
    moduleId?: string;
  }) => Promise<void>;
  logPermissionCheck: (params: {
    action: string;
    resource: string;
    moduleId?: string;
    success: boolean;
    duration?: number;
  }) => Promise<void>;
  logRoleAssignment: (params: {
    targetUserId: string;
    roleId: string;
    roleName: string;
    action: 'assign' | 'revoke';
    reason?: string;
    moduleId?: string;
  }) => Promise<void>;
  logRoleManagement: (params: {
    action: string;
    resource: string;
    success: boolean;
    metadata?: Record<string, unknown>;
  }) => Promise<void>;
  getPermissionHistory: (startDate: Date, endDate: Date) => Promise<void>;
  getRoleHistory: (startDate: Date, endDate: Date) => Promise<void>;
  getAuditStatistics: (startDate: Date, endDate: Date) => Promise<void>;
  exportAuditLogs: (format: 'csv' | 'json') => Promise<string>;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  refreshAuditData: () => Promise<void>;
  clearAuditData: () => void;
}

export function useAudit({
  companyId: _companyId,
  userId,
  autoRefresh = false,
  refreshInterval = 30 * 60 * 1000 // 30 minutes
}: UseAuditOptions): UseAuditReturn {
  const [permissionHistory, setPermissionHistory] = useState<unknown[]>([]);
  const [roleHistory, setRoleHistory] = useState<unknown[]>([]);
  const [auditStatistics, setAuditStatistics] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Log permission change
  const logPermissionChange = useCallback(async (params: {
    targetUserId: string;
    action: 'grant' | 'revoke' | 'modify';
    permissions: RBACPermission[];
    reason?: string;
    moduleId?: string;
  }): Promise<void> => {
    try {
      await auditService.logPermissionChange(
        userId,
        params.targetUserId,
        params.action,
        params.permissions,
        params.reason,
        { moduleId: params.moduleId }
      );
    } catch (err) {
      console.error('Failed to log permission change:', err);
    }
  }, [userId]);

  // Log permission check
  const logPermissionCheck = useCallback(async (params: {
    action: string;
    resource: string;
    moduleId?: string;
    success: boolean;
    duration?: number;
  }): Promise<void> => {
    try {
      await auditService.logPermissionCheck(
        userId,
        params.action,
        params.resource,
        params.success,
        params.moduleId,
        params.duration
      );
    } catch (err) {
      console.error('Failed to log permission check:', err);
    }
  }, [userId]);

  // Log role assignment
  const logRoleAssignment = useCallback(async (params: {
    targetUserId: string;
    roleId: string;
    roleName: string;
    action: 'assign' | 'revoke';
    reason?: string;
    moduleId?: string;
  }): Promise<void> => {
    try {
      // Mock role object for logging
      const mockRole: RBACRole = {
        id: params.roleId,
        name: params.roleName,
        description: '',
        permissions: [],
        isSystem: false,
        isActive: true,
        priority: 0,
        subscriptionTier: 'basic' as 'basic' | 'premium' | 'enterprise',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await auditService.logRoleAssignment(
        userId,
        params.targetUserId,
        params.action === 'assign' ? 'grant' : 'revoke',
        [mockRole],
        params.reason,
        { moduleId: params.moduleId }
      );
    } catch (err) {
      console.error('Failed to log role assignment:', err);
    }
  }, [userId]);

  // Log role management
  const logRoleManagement = useCallback(async (params: {
    action: string;
    resource: string;
    success: boolean;
    metadata?: Record<string, unknown>;
  }): Promise<void> => {
    try {
      await auditService.logResourceAccess(
        userId,
        'access',
        params.resource,
        params.success,
        undefined,
        undefined,
        params.metadata
      );
    } catch (err) {
      console.error('Failed to log role management:', err);
    }
  }, [userId]);

  // Get permission history
  const getPermissionHistory = useCallback(async (startDate: Date, endDate: Date): Promise<void> => {
    try {
      setIsLoading(true);
      const logs = await auditService.getAuditHistory({
        userId,
        startDate,
        endDate,
        resource: 'permissions'
      });
      setPermissionHistory(logs);
    } catch (err) {
      setError('Failed to get permission history');
      console.error('Failed to get permission history:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // Get role history
  const getRoleHistory = useCallback(async (startDate: Date, endDate: Date): Promise<void> => {
    try {
      setIsLoading(true);
      const logs = await auditService.getAuditHistory({
        userId,
        startDate,
        endDate,
        resource: 'roles'
      });
      setRoleHistory(logs);
    } catch (err) {
      setError('Failed to get role history');
      console.error('Failed to get role history:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // Get audit statistics
  const getAuditStatistics = useCallback(async (startDate: Date, endDate: Date): Promise<void> => {
    try {
      setIsLoading(true);
      const stats = await auditService.getAuditStats(startDate, endDate);
      setAuditStatistics(stats);
    } catch {
      setError('Failed to get audit statistics');
      console.error('Failed to get audit statistics');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Export audit logs
  const exportAuditLogs = useCallback(async (format: 'csv' | 'json'): Promise<string> => {
    try {
      if (format === 'csv') {
        return await auditService.exportAuditLogsToCSV();
      } else {
        const logs = await auditService.getAuditHistory();
        return JSON.stringify(logs, null, 2);
      }
    } catch {
      throw new Error('Failed to export audit logs');
    }
  }, []);

  // Refresh audit data
  const refreshAuditData = useCallback(async (): Promise<void> => {
    try {
      setIsRefreshing(true);
      const endDate = new Date();
      const startDate = new Date(endDate.getTime() - 24 * 60 * 60 * 1000); // Last 24 hours
      
      await Promise.all([
        getPermissionHistory(startDate, endDate),
        getRoleHistory(startDate, endDate),
        getAuditStatistics(startDate, endDate)
      ]);
    } catch (err) {
      setError('Failed to refresh audit data');
      console.error('Failed to refresh audit data:', err);
    } finally {
      setIsRefreshing(false);
    }
  }, [getPermissionHistory, getRoleHistory, getAuditStatistics]);

  // Clear audit data
  const clearAuditData = useCallback((): void => {
    setPermissionHistory([]);
    setRoleHistory([]);
    setAuditStatistics(null);
    setError(null);
  }, []);

  // Auto-refresh effect
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(refreshAuditData, refreshInterval);
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, refreshAuditData]);

  return {
    permissionHistory,
    roleHistory,
    auditStatistics,
    logPermissionChange,
    logPermissionCheck,
    logRoleAssignment,
    logRoleManagement,
    getPermissionHistory,
    getRoleHistory,
    getAuditStatistics,
    exportAuditLogs,
    isLoading,
    isRefreshing,
    error,
    refreshAuditData,
    clearAuditData
  };
} 