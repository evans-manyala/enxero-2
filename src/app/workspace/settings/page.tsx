'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';

import { 
  Building2, 
  Shield, 
  Users, 
  Link, 
  Workflow, 
  FileCheck, 
  Upload, 
  Download,
  Settings as SettingsIcon,
  Activity
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { SettingsCard, SettingsCardGrid } from '@/components/settings/SettingsCard';

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  
  // Check if user can access settings
  if (!hasPermission('read', 'settings')) {
    return <AccessDenied message="You do not have permission to access settings" />;
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Configure your organization's settings and preferences
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {hasPermission('admin', 'settings') && (
            <Button variant="outline" onClick={() => router.push('/workspace/settings/import')}>
              <Upload className="h-4 w-4 mr-2" />
              Import Settings
            </Button>
          )}
          {hasPermission('export', 'settings') && (
            <Button variant="outline" onClick={() => router.push('/workspace/settings/export')}>
              <Download className="h-4 w-4 mr-2" />
              Export Settings
            </Button>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Settings</CardTitle>
            <SettingsIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              12 modified this week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Integrations</CardTitle>
            <Link className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              2 new this month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">
              +3% from last week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Changes</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              Changes in last 24 hours
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Settings Categories */}
      <SettingsCardGrid>
        {/* Company Profile */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Company Profile"
            description="Manage your company information and branding"
            icon={Building2}
            href="/workspace/settings/company"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Basic"
            settingsCount={12}
            lastModified={new Date('2024-01-15')}
          />
        )}

        {/* Security Settings */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Security"
            description="Configure security settings and access controls"
            icon={Shield}
            href="/workspace/settings/security"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Premium"
            settingsCount={28}
            lastModified={new Date('2024-01-14')}
          />
        )}

        {/* User Management */}
        {hasPermission('read', 'users') && (
          <SettingsCard
            title="User Management"
            description="Manage users, roles, and permissions"
            icon={Users}
            href="/workspace/users"
            canEdit={hasPermission('write', 'users')}
            canView={hasPermission('read', 'users')}
            requiredPermission="users"
            subscriptionTier="Premium"
            settingsCount={45}
            lastModified={new Date('2024-01-13')}
          />
        )}

        {/* Integrations */}
        {hasPermission('read', 'integrations') && (
          <SettingsCard
            title="Integrations"
            description="Connect with third-party services"
            icon={Link}
            href="/workspace/settings/integrations"
            canEdit={hasPermission('write', 'integrations')}
            canView={hasPermission('read', 'integrations')}
            requiredPermission="integrations"
            subscriptionTier="Premium"
            settingsCount={18}
            lastModified={new Date('2024-01-12')}
          />
        )}

        {/* Workflows */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Workflows"
            description="Configure automated workflows and processes"
            icon={Workflow}
            href="/workspace/settings/workflows"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Enterprise"
            settingsCount={32}
            lastModified={new Date('2024-01-11')}
          />
        )}

        {/* Compliance */}
        {hasPermission('read', 'audit') && (
          <SettingsCard
            title="Compliance"
            description="Manage compliance and audit requirements"
            icon={FileCheck}
            href="/workspace/settings/compliance"
            canEdit={hasPermission('write', 'audit')}
            canView={hasPermission('read', 'audit')}
            requiredPermission="audit"
            subscriptionTier="Enterprise"
            settingsCount={24}
            lastModified={new Date('2024-01-10')}
          />
        )}

        {/* Billing */}
        {hasPermission('read', 'billing') && (
          <SettingsCard
            title="Billing"
            description="Manage billing and subscription settings"
            icon={Building2}
            href="/workspace/settings/billing"
            canEdit={hasPermission('write', 'billing')}
            canView={hasPermission('read', 'billing')}
            requiredPermission="billing"
            subscriptionTier="Basic"
            settingsCount={8}
            lastModified={new Date('2024-01-09')}
          />
        )}

        {/* Data Management */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Data Management"
            description="Configure data retention and privacy settings"
            icon={FileCheck}
            href="/workspace/settings/data"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Premium"
            settingsCount={15}
            lastModified={new Date('2024-01-08')}
          />
        )}

        {/* Notifications */}
        {hasPermission('read', 'notifications') && (
          <SettingsCard
            title="Notifications"
            description="Configure notification preferences"
            icon={Activity}
            href="/workspace/settings/notifications"
            canEdit={hasPermission('write', 'notifications')}
            canView={hasPermission('read', 'notifications')}
            requiredPermission="notifications"
            subscriptionTier="Basic"
            settingsCount={22}
            lastModified={new Date('2024-01-07')}
          />
        )}

        {/* Regional Settings */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Regional Settings"
            description="Configure timezone and locale settings"
            icon={Building2}
            href="/workspace/settings/regional"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Basic"
            settingsCount={6}
            lastModified={new Date('2024-01-06')}
          />
        )}

        {/* Theme Settings */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Theme Settings"
            description="Customize the appearance and branding"
            icon={SettingsIcon}
            href="/workspace/settings/theme"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Basic"
            settingsCount={14}
            lastModified={new Date('2024-01-05')}
          />
        )}

        {/* Print Settings */}
        {hasPermission('read', 'settings') && (
          <SettingsCard
            title="Print Settings"
            description="Configure printing and document settings"
            icon={FileCheck}
            href="/workspace/settings/printing"
            canEdit={hasPermission('write', 'settings')}
            canView={hasPermission('read', 'settings')}
            requiredPermission="settings"
            subscriptionTier="Basic"
            settingsCount={9}
            lastModified={new Date('2024-01-04')}
          />
        )}
      </SettingsCardGrid>

      {/* No Access Message */}
      {!hasPermission('read', 'settings') && 
       !hasPermission('read', 'users') && 
       !hasPermission('read', 'integrations') && 
       !hasPermission('read', 'audit') && 
       !hasPermission('read', 'billing') && 
       !hasPermission('read', 'notifications') && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-muted-foreground">
              <Shield className="h-5 w-5 mr-2" />
              No Access
            </CardTitle>
            <CardDescription>
              You don't have permission to view any settings sections.
              Contact your administrator for access.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              onClick={() => router.push('/workspace/settings/security')}
            >
              Request Access
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Advanced Settings Section */}
      {hasPermission('admin', 'settings') && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon className="h-5 w-5 mr-2" />
              Advanced Settings
            </CardTitle>
            <CardDescription>
              Administrative settings and system configuration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <Button 
                variant="outline" 
                onClick={() => router.push('/workspace/settings/backup')}
                className="justify-start"
              >
                <Download className="h-4 w-4 mr-2" />
                Backup & Restore
              </Button>
              <Button 
                variant="outline" 
                onClick={() => router.push('/workspace/settings/templates')}
                className="justify-start"
              >
                <FileCheck className="h-4 w-4 mr-2" />
                Settings Templates
              </Button>
              <Button 
                variant="outline" 
                onClick={() => router.push('/workspace/settings/audit')}
                className="justify-start"
              >
                <Activity className="h-4 w-4 mr-2" />
                Settings Audit
              </Button>
              <Button 
                variant="outline" 
                onClick={() => router.push('/workspace/settings/performance')}
                className="justify-start"
              >
                <SettingsIcon className="h-4 w-4 mr-2" />
                Performance Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 