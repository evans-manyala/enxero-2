import { ApiClient } from '@/lib/api';
import { RBACService } from '@/services/rbac/rbacService';
import { Settings, SettingsCategory, SettingsExport, SettingsTemplate, SettingsBackup, SettingsAuditLog } from '@/types/settings/settings';
import { PermissionResource, ExtendedPermissionAction } from '@/types/rbac/unifiedRBAC';

export class SettingsService {
  constructor(
    private apiClient: ApiClient,
    private rbacService: RBACService
  ) {}

  async getSettings(
    companyId: string, 
    category?: SettingsCategory,
    userId?: string
  ): Promise<Settings[]> {
    // RBAC Check
    if (userId) {
      const hasPermission = await this.rbacService.checkPermission(
        userId,
        companyId,
        'read',
        this.getResourceFromCategory(category)
      );
      
      if (!hasPermission) {
        throw new Error('Insufficient permissions to access settings');
      }
    }

    const params = category ? { category } : {};
    const settings = await this.apiClient.get(`/settings/companies/${companyId}?${new URLSearchParams(params as Record<string, string>).toString()}`);
    
    // Filter settings based on user permissions
    if (userId) {
      return this.filterSettingsByPermissions(settings as Settings[], userId, companyId);
    }
    
    return settings as Settings[];
  }

  async getSetting(
    companyId: string, 
    key: string,
    userId?: string
  ): Promise<Settings | null> {
    // RBAC Check
    if (userId) {
      const hasPermission = await this.rbacService.checkPermission(
        userId,
        companyId,
        'read',
        'settings'
      );
      
      if (!hasPermission) {
        throw new Error('Insufficient permissions to access setting');
      }
    }

    try {
      const setting = await this.apiClient.get(`/settings/companies/${companyId}/keys/${key}`);
      
      // Check if user can access this specific setting
      if (userId && (setting as Record<string, unknown>).requiredPermission) {
        const requiredPermission = (setting as Record<string, unknown>).requiredPermission as { action: string; resource: string };
        const canAccess = await this.rbacService.checkPermission(
          userId,
          companyId,
          requiredPermission.action as ExtendedPermissionAction,
          requiredPermission.resource as PermissionResource
        );
        
        if (!canAccess) {
          return null;
        }
      }
      
      return setting as Settings | null;
    } catch {
      return null;
    }
  }

  async updateSetting(
    companyId: string,
    key: string,
    value: unknown,
    userId: string
  ): Promise<Settings> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'update',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to update setting');
    }

    // Get the setting to check specific permissions
    const setting = await this.getSetting(companyId, key, userId);
    if (!setting) {
      throw new Error('Setting not found or access denied');
    }

    // Check if user can edit this specific setting
    if (setting.editableByRoles) {
      const userRoles = await this.rbacService.getUserRoles(userId, companyId);
      const canEdit = userRoles.some(role => setting.editableByRoles!.includes(role.roleId));
      
      if (!canEdit) {
        throw new Error('Insufficient permissions to edit this setting');
      }
    }

    const updatedSetting = await this.apiClient.put(
      `/settings/companies/${companyId}/keys/${key}`, 
      { value }
    );

    // Audit Log - removed for now

    return updatedSetting as Settings;
  }

  async updateSettings(
    companyId: string,
    updates: Record<string, unknown>,
    userId: string
  ): Promise<Settings[]> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'update',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to update settings');
    }

    const updatedSettings = await this.apiClient.put(
      `/settings/companies/${companyId}/batch`, 
      { updates }
    );

    // Audit Log - removed for now

    return updatedSettings as Settings[];
  }

  async resetSettings(
    companyId: string, 
    category?: SettingsCategory,
    userId?: string
  ): Promise<void> {
    // RBAC Check
    if (userId) {
      const hasPermission = await this.rbacService.checkPermission(
        userId,
        companyId,
        'admin',
        'settings'
      );
      
      if (!hasPermission) {
        throw new Error('Insufficient permissions to reset settings');
      }
    }

    const params = category ? { category } : {};
    await this.apiClient.post(`/settings/companies/${companyId}/reset`, params);

    // Audit Log - removed for now
  }

  async exportSettings(
    companyId: string,
    userId: string
  ): Promise<SettingsExport> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'export',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to export settings');
    }

    const exportData = await this.apiClient.get(`/settings/companies/${companyId}/export`);

    // Audit Log - removed for now

    return exportData as SettingsExport;
  }

  async importSettings(
    companyId: string,
    settings: Settings[],
    userId: string
  ): Promise<Settings[]> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'import',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to import settings');
    }

    const importedSettings = await this.apiClient.post(
      `/settings/companies/${companyId}/import`, 
      { settings }
    );

    // Audit Log - removed for now

    return importedSettings as Settings[];
  }

  async getSettingsTemplates(): Promise<SettingsTemplate[]> {
    return this.apiClient.get('/settings/templates');
  }

  async applyTemplate(
    companyId: string,
    templateId: string,
    userId: string
  ): Promise<Settings[]> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'configure',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to apply settings template');
    }

    const appliedSettings = await this.apiClient.post(
      `/settings/companies/${companyId}/templates/${templateId}`,
      {}
    );

    // Audit Log - removed for now

    return appliedSettings as Settings[];
  }

  async createBackup(
    companyId: string,
    userId: string,
    description?: string
  ): Promise<SettingsBackup> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'backup',
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to create settings backup');
    }

    const backup = await this.apiClient.post(`/settings/companies/${companyId}/backup`, {
      description
    });

    // Audit Log - removed for now

    return backup as SettingsBackup;
  }

  async restoreBackup(
    companyId: string,
    backupId: string,
    userId: string
  ): Promise<Settings[]> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'restore' as ExtendedPermissionAction,
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to restore settings backup');
    }

    const restoredSettings = await this.apiClient.post(
      `/settings/companies/${companyId}/backup/${backupId}/restore`,
      {}
    );

    // Audit Log - removed for now

    return restoredSettings as Settings[];
  }

  async getAuditLogs(
    companyId: string,
    userId: string,
    filters?: {
      startDate?: Date;
      endDate?: Date;
      action?: string;
      settingKey?: string;
      limit?: number;
    }
  ): Promise<SettingsAuditLog[]> {
    // RBAC Check
    const hasPermission = await this.rbacService.checkPermission(
      userId,
      companyId,
      'audit' as ExtendedPermissionAction,
      'settings'
    );
    
    if (!hasPermission) {
      throw new Error('Insufficient permissions to view settings audit logs');
    }

    const params = filters ? { ...filters } : {};
    return this.apiClient.get(`/settings/companies/${companyId}/audit-logs?${new URLSearchParams(params as Record<string, string>).toString()}`) as Promise<SettingsAuditLog[]>;
  }

  private getResourceFromCategory(category?: SettingsCategory): PermissionResource {
    switch (category) {
      case 'company': return 'settings';
      case 'security': return 'settings';
      case 'user_management': return 'users';
      case 'role_management': return 'roles';
      case 'audit_logs': return 'audit';
      case 'workflows': return 'system';
      case 'compliance': return 'system';
      case 'data': return 'system';
      case 'notifications': return 'notifications';
      case 'regional': return 'settings';
      case 'theme': return 'settings';
      case 'printing': return 'settings';
      case 'email': return 'settings';
      case 'payments': return 'payments';
      case 'reports': return 'reports';
      case 'help': return 'system';
      case 'journals': return 'system';
      default: return 'settings';
    }
  }

  private async filterSettingsByPermissions(
    settings: Settings[],
    userId: string,
    companyId: string
  ): Promise<Settings[]> {
    const userRoles = await this.rbacService.getUserRoles(userId, companyId);
    const roleIds = userRoles.map(role => role.roleId);

    return settings.filter(setting => {
      // Check if setting is visible to user's roles
      if (setting.visibleToRoles && !setting.visibleToRoles.some(roleId => roleIds.includes(roleId))) {
        return false;
      }

             // Check if setting has required permission
       if ((setting as unknown as Record<string, unknown>).requiredPermission) {
         const requiredPermission = (setting as unknown as Record<string, unknown>).requiredPermission as { action: string; resource: string };
         return this.rbacService.checkPermission(
           userId,
           companyId,
           requiredPermission.action as ExtendedPermissionAction,
           requiredPermission.resource as PermissionResource
         );
       }

      return true;
    });
  }
} 