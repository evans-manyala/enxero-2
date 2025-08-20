import React, { useState, useEffect } from 'react';
import { useSettings } from '@/hooks/use-settings/useSettings';
import { Settings, SettingsCategory } from '@/types/settings/settings';
import { PermissionResource } from '@/types/rbac/unifiedRBAC';

import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Loader2, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface SettingsFormProps {
  category: SettingsCategory;
  companyId: string;
  userId?: string;
  onSave?: (settings: Settings[]) => void;
  enableRBAC?: boolean;
  showPermissionIndicators?: boolean;
  showAuditInfo?: boolean;
  className?: string;
}

interface SettingsFieldProps {
  setting: Settings;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled?: boolean;
  showPermissionIndicator?: boolean;
  hasPermission: boolean;
}

// Permission Indicator Component
function PermissionIndicator({ 
  permission, hasPermission 
}: { 
  permission?: unknown; 
  hasPermission: boolean; 
}) {
  if (!permission) return null;

  return (
    <Badge 
      variant={hasPermission ? "default" : "destructive"}
      className="ml-2"
    >
      {hasPermission ? (
        <CheckCircle className="h-3 w-3 mr-1" />
      ) : (
        <AlertCircle className="h-3 w-3 mr-1" />
      )}
      {hasPermission ? 'Allowed' : 'Denied'}
    </Badge>
  );
}

// Settings Field Component
function SettingsField({ 
  setting, value, onChange, disabled = false, showPermissionIndicator = false, hasPermission
}: SettingsFieldProps) {
  const canEdit = !disabled && hasPermission;

  const renderField = () => {
    switch (setting.type) {
      case 'string':
        return (
          <Input
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            disabled={!canEdit}
            placeholder={setting.description}
            className={!canEdit ? 'opacity-50' : ''}
          />
        );
      case 'number':
        return (
          <Input
            type="number"
            value={String(value || '')}
            onChange={(e) => onChange(Number(e.target.value))}
            disabled={!canEdit}
            placeholder={setting.description}
            className={!canEdit ? 'opacity-50' : ''}
          />
        );
      case 'boolean':
        return (
          <Switch
            checked={Boolean(value)}
            onCheckedChange={onChange}
            disabled={!canEdit}
            className={!canEdit ? 'opacity-50' : ''}
          />
        );
      case 'array':
        return (
          <Select
            value={String(value || '')}
            onValueChange={onChange}
            disabled={!canEdit}
          >
            <SelectTrigger className={!canEdit ? 'opacity-50' : ''}>
              <SelectValue placeholder={setting.description} />
            </SelectTrigger>
            <SelectContent>
              {setting.validation?.enum?.map(option => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Textarea
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            disabled={!canEdit}
            placeholder={setting.description}
            className={!canEdit ? 'opacity-50' : ''}
          />
        );
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={setting.key} className="text-sm font-medium">
          {setting.description}
          {setting.isRequired && <span className="text-red-500 ml-1">*</span>}
          {setting.isSystem && (
            <Badge variant="secondary" className="ml-2">
              System
            </Badge>
          )}
        </Label>
        {showPermissionIndicator && (
          <PermissionIndicator 
            permission={setting.requiredPermission}
            hasPermission={hasPermission}
          />
        )}
      </div>
      {renderField()}
      {(() => {
        const helpText = setting.metadata?.help;
        return helpText && typeof helpText === 'string' ? (
          <p className="text-xs text-muted-foreground">{helpText}</p>
        ) : null;
      })()}
      {!canEdit && showPermissionIndicator && (
        <p className="text-xs text-muted-foreground flex items-center">
          <Shield className="h-3 w-3 mr-1" />
          You don't have permission to modify this setting
        </p>
      )}
    </div>
  );
}

// Settings Loader Component
function SettingsLoader() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="flex items-center space-x-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm text-muted-foreground">
          Loading settings...
        </span>
      </div>
    </div>
  );
}

// Access Denied Component
function AccessDenied({ message }: { message: string }) {
  return (
    <Card className="border-destructive/20 bg-destructive/5">
      <CardHeader>
        <CardTitle className="flex items-center text-destructive">
          <AlertCircle className="h-5 w-5 mr-2" />
          Access Denied
        </CardTitle>
        <CardDescription>
          {message}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

// Main Settings Form Component
export function SettingsForm({ 
  category, companyId, userId, onSave, enableRBAC = true, showPermissionIndicators = true, showAuditInfo = true, className
}: SettingsFormProps) {
  const { 
    settings, 
    isLoading, 
    updateSetting, 
    canRead, 
    canWrite, 
    hasPermission,
    error,
    clearError
  } = useSettings(companyId, category, { 
    enableRBAC, 
    userId, 
    autoRefresh: true 
  });

  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Initialize form data when settings load
  useEffect(() => {
    const initialData: Record<string, unknown> = {};
    settings.forEach(setting => {
      initialData[setting.key] = setting.value;
    });
    setFormData(initialData);
    setHasChanges(false);
  }, [settings]);

  // Track changes
  useEffect(() => {
    const hasAnyChanges = settings.some(setting => {
      const currentValue = formData[setting.key];
      return currentValue !== setting.value;
    });
    setHasChanges(hasAnyChanges);
  }, [formData, settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!canWrite()) {
      toast.error('You do not have permission to modify settings');
      return;
    }

    if (!hasChanges) {
      toast.info('No changes to save');
      return;
    }

    setIsSaving(true);

    try {
      const updates: Settings[] = [];
      for (const [key, value] of Object.entries(formData)) {
        const setting = settings.find(s => s.key === key);
        if (setting && setting.value !== value) {
                     // Check specific permission for this setting
           if (setting.requiredPermission) {
             const canEdit = hasPermission(
               'update',
               setting.requiredPermission as PermissionResource
             );
            
            if (!canEdit) {
              toast.error(`You do not have permission to modify ${setting.description}`);
              continue;
            }
          }

          const updated = await updateSetting(key, value);
          updates.push(updated);
        }
      }
      
      if (updates.length > 0) {
        onSave?.(updates);
        toast.success(`Successfully updated ${updates.length} setting${updates.length > 1 ? 's' : ''}`);
        setHasChanges(false);
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    const initialData: Record<string, unknown> = {};
    settings.forEach(setting => {
      initialData[setting.key] = setting.value;
    });
    setFormData(initialData);
    setHasChanges(false);
    toast.info('Settings reset to original values');
  };

  if (isLoading) {
    return <SettingsLoader />;
  }

  if (!canRead()) {
    return <AccessDenied message="You do not have permission to view these settings" />;
  }

  if (error) {
    return (
      <Card className="border-destructive/20 bg-destructive/5">
        <CardHeader>
          <CardTitle className="flex items-center text-destructive">
            <AlertCircle className="h-5 w-5 mr-2" />
            Error Loading Settings
          </CardTitle>
          <CardDescription>
            {error}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={clearError} variant="outline">
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Settings Summary */}
        {showAuditInfo && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Settings Overview
              </CardTitle>
              <CardDescription>
                {settings.length} settings available • {settings.filter(s => s.isSystem).length} system settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Category:</span> {category}
                </div>
                <div>
                  <span className="font-medium">Editable:</span> {canWrite() ? 'Yes' : 'No'}
                </div>
                <div>
                  <span className="font-medium">Changes:</span> {hasChanges ? 'Yes' : 'No'}
                </div>
                <div>
                  <span className="font-medium">RBAC:</span> {enableRBAC ? 'Enabled' : 'Disabled'}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings Fields */}
        <div className="space-y-6">
          {settings.map(setting => (
            <Card key={setting.key}>
              <CardContent className="pt-6">
                <SettingsField
                  setting={setting}
                  value={formData[setting.key]}
                  onChange={(value) => setFormData(prev => ({ ...prev, [setting.key]: value }))}
                  disabled={!canWrite()}
                  showPermissionIndicator={showPermissionIndicators}
                                     hasPermission={hasPermission('update', (setting.requiredPermission || 'settings') as PermissionResource)}
                />
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-end space-x-2">
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleReset}
            disabled={!canWrite() || !hasChanges}
          >
            Reset
          </Button>
          <Button 
            type="submit" 
            disabled={isSaving || !canWrite() || !hasChanges}
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Saving...
              </>
            ) : (
              'Save Settings'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
} 