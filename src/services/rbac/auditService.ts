
import { RBACPermission } from '@/types/rbac/unifiedRBAC';
import { RBACRole } from '@/types/rbac/unifiedRBAC';

export interface AuditLogEntry {
  id: string;
  userId: string;
  targetUserId?: string;
  action: 'grant' | 'revoke' | 'modify' | 'check' | 'access' | 'login' | 'logout' | 'failed_login';
  resource?: string;
  moduleId?: string;
  permissions?: string[];
  roles?: string[];
  reason?: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  errorMessage?: string;
  duration?: number;
  metadata?: Record<string, unknown>;
}

export interface AuditLogFilter {
  userId?: string;
  targetUserId?: string;
  action?: string;
  resource?: string;
  moduleId?: string;
  startDate?: Date;
  endDate?: Date;
  success?: boolean;
  ipAddress?: string;
}

export interface AuditLogStats {
  totalEntries: number;
  successfulActions: number;
  failedActions: number;
  successRate: number;
  averageDuration: number;
  topActions: Array<{ action: string; count: number }>;
  topUsers: Array<{ userId: string; count: number }>;
  topResources: Array<{ resource: string; count: number }>;
}

export class RBACAuditService {
  private logs: AuditLogEntry[] = [];
  private maxLogs = 10000; // Maximum logs to keep in memory
  private isEnabled = true;

  /**
   * Log a permission change
   */
  async logPermissionChange(
    userId: string,
    targetUserId: string,
    action: 'grant' | 'revoke' | 'modify',
    permissions: RBACPermission[],
    reason?: string,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    if (!this.isEnabled) return;

    const entry: AuditLogEntry = {
      id: this.generateId(),
        userId,
        targetUserId,
        action,
      resource: 'permissions',
        permissions: permissions.map(p => p.id),
        reason,
        timestamp: new Date(),
        ipAddress: this.getClientIP(),
        userAgent: this.getUserAgent(),
      success: true,
      metadata
    };

    this.addLogEntry(entry);
  }

  /**
   * Log a role assignment change
   */
  async logRoleAssignment(
    userId: string,
    targetUserId: string,
    action: 'grant' | 'revoke' | 'modify',
    roles: RBACRole[],
    reason?: string,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    if (!this.isEnabled) return;

    const entry: AuditLogEntry = {
      id: this.generateId(),
      userId,
      targetUserId,
      action,
      resource: 'roles',
      roles: roles.map(r => r.id),
      reason,
      timestamp: new Date(),
      ipAddress: this.getClientIP(),
      userAgent: this.getUserAgent(),
      success: true,
      metadata
    };

    this.addLogEntry(entry);
  }

  /**
   * Log a permission check
   */
  async logPermissionCheck(
    userId: string,
    action: string,
    resource: string,
    success: boolean,
    moduleId?: string,
    duration?: number,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    if (!this.isEnabled) return;

    const entry: AuditLogEntry = {
      id: this.generateId(),
        userId,
        action: 'check',
        resource,
      moduleId,
        timestamp: new Date(),
        ipAddress: this.getClientIP(),
        userAgent: this.getUserAgent(),
        success,
      duration,
      metadata
    };

    this.addLogEntry(entry);
  }

  /**
   * Log user authentication events
   */
  async logAuthentication(
    userId: string,
    action: 'login' | 'logout' | 'failed_login',
    success: boolean,
    errorMessage?: string,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    if (!this.isEnabled) return;

    const entry: AuditLogEntry = {
      id: this.generateId(),
        userId,
        action,
        timestamp: new Date(),
        ipAddress: this.getClientIP(),
        userAgent: this.getUserAgent(),
      success,
      errorMessage,
      metadata
    };

    this.addLogEntry(entry);
  }

  /**
   * Log resource access
   */
  async logResourceAccess(
    userId: string,
    action: 'access',
    resource: string,
    success: boolean,
    moduleId?: string,
    duration?: number,
    metadata?: Record<string, unknown>
  ): Promise<void> {
    if (!this.isEnabled) return;

    const entry: AuditLogEntry = {
      id: this.generateId(),
        userId,
        action,
      resource,
      moduleId,
        timestamp: new Date(),
        ipAddress: this.getClientIP(),
        userAgent: this.getUserAgent(),
      success,
      duration,
      metadata
    };

    this.addLogEntry(entry);
  }

  /**
   * Get audit log history
   */
  async getAuditHistory(
    filter: AuditLogFilter = {},
    limit: number = 100,
    offset: number = 0
  ): Promise<AuditLogEntry[]> {
    let filteredLogs = this.logs;

    // Apply filters
    if (filter.userId) {
      filteredLogs = filteredLogs.filter(log => log.userId === filter.userId);
    }

    if (filter.targetUserId) {
      filteredLogs = filteredLogs.filter(log => log.targetUserId === filter.targetUserId);
    }

    if (filter.action) {
      filteredLogs = filteredLogs.filter(log => log.action === filter.action);
    }

    if (filter.resource) {
      filteredLogs = filteredLogs.filter(log => log.resource === filter.resource);
    }

    if (filter.moduleId) {
      filteredLogs = filteredLogs.filter(log => log.moduleId === filter.moduleId);
    }

    if (filter.startDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp >= filter.startDate!);
    }

    if (filter.endDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp <= filter.endDate!);
    }

    if (filter.success !== undefined) {
      filteredLogs = filteredLogs.filter(log => log.success === filter.success);
    }

    if (filter.ipAddress) {
      filteredLogs = filteredLogs.filter(log => log.ipAddress === filter.ipAddress);
    }

    // Sort by timestamp (newest first)
    filteredLogs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    // Apply pagination
    return filteredLogs.slice(offset, offset + limit);
  }

  /**
   * Get audit log statistics
   */
  async getAuditStats(
    startDate?: Date,
    endDate?: Date
  ): Promise<AuditLogStats> {
    let filteredLogs = this.logs;

    if (startDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp >= startDate);
    }

    if (endDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp <= endDate);
    }

    const totalEntries = filteredLogs.length;
    const successfulActions = filteredLogs.filter(log => log.success).length;
    const failedActions = totalEntries - successfulActions;
    const successRate = totalEntries > 0 ? successfulActions / totalEntries : 0;

    // Calculate average duration
    const logsWithDuration = filteredLogs.filter(log => log.duration !== undefined);
    const averageDuration = logsWithDuration.length > 0
      ? logsWithDuration.reduce((sum, log) => sum + (log.duration || 0), 0) / logsWithDuration.length
      : 0;

    // Get top actions
    const actionCounts = new Map<string, number>();
    filteredLogs.forEach(log => {
      const count = actionCounts.get(log.action) || 0;
      actionCounts.set(log.action, count + 1);
    });

    const topActions = Array.from(actionCounts.entries())
      .map(([action, count]) => ({ action, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Get top users
    const userCounts = new Map<string, number>();
    filteredLogs.forEach(log => {
      const count = userCounts.get(log.userId) || 0;
      userCounts.set(log.userId, count + 1);
    });

    const topUsers = Array.from(userCounts.entries())
      .map(([userId, count]) => ({ userId, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Get top resources
    const resourceCounts = new Map<string, number>();
    filteredLogs.forEach(log => {
      if (log.resource) {
        const count = resourceCounts.get(log.resource) || 0;
        resourceCounts.set(log.resource, count + 1);
      }
    });

    const topResources = Array.from(resourceCounts.entries())
      .map(([resource, count]) => ({ resource, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return {
      totalEntries,
      successfulActions,
      failedActions,
      successRate,
      averageDuration,
      topActions,
      topUsers,
      topResources
    };
  }

  /**
   * Export audit logs to CSV
   */
  async exportAuditLogsToCSV(
    filter: AuditLogFilter = {}
  ): Promise<string> {
    const logs = await this.getAuditHistory(filter, 10000, 0);

    const headers = [
      'ID',
      'User ID',
      'Target User ID',
      'Action',
      'Resource',
      'Module ID',
      'Permissions',
      'Roles',
      'Reason',
      'Timestamp',
      'IP Address',
      'User Agent',
      'Success',
      'Error Message',
      'Duration',
      'Metadata'
    ];

    const rows = logs.map(log => [
      log.id,
      log.userId,
      log.targetUserId || '',
      log.action,
      log.resource || '',
      log.moduleId || '',
      log.permissions?.join(';') || '',
      log.roles?.join(';') || '',
      log.reason || '',
      log.timestamp.toISOString(),
      log.ipAddress,
      log.userAgent,
      log.success ? 'Yes' : 'No',
      log.errorMessage || '',
      log.duration?.toString() || '',
      log.metadata ? JSON.stringify(log.metadata) : ''
    ]);

    return [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
  }

  /**
   * Enable or disable audit logging
   */
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  /**
   * Clear all audit logs
   */
  clearLogs(): void {
    this.logs = [];
  }

  /**
   * Get audit log count
   */
  getLogCount(): number {
    return this.logs.length;
  }

  /**
   * Add log entry with automatic cleanup
   */
  private addLogEntry(entry: AuditLogEntry): void {
    this.logs.push(entry);

    // Cleanup old logs if we exceed the maximum
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }
  }

  /**
   * Generate unique ID for log entries
   */
  private generateId(): string {
    return `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Get client IP address (mock implementation)
   */
  private getClientIP(): string {
    // In a real implementation, this would get the actual IP
    return '127.0.0.1';
  }

  /**
   * Get user agent (mock implementation)
   */
  private getUserAgent(): string {
    // In a real implementation, this would get the actual user agent
    return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  }
}

// Global audit service instance
export const auditService = new RBACAuditService(); 