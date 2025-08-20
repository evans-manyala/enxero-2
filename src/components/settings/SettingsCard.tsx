import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { PermissionResource } from '@/types/rbac/unifiedRBAC';

interface SettingsCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  canEdit?: boolean;
  canView?: boolean;
  requiredPermission?: PermissionResource;
  subscriptionTier?: string;
  isSystem?: boolean;
  settingsCount?: number;
  lastModified?: Date;
  className?: string;
  onClick?: () => void;
}

export function SettingsCard({ 
  title, 
  description, 
  icon: Icon, 
  href, 
  canEdit = false,
  canView = true,
  requiredPermission,
  subscriptionTier,
  isSystem = false,
  settingsCount,
  lastModified,
  className,
  onClick
}: SettingsCardProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default navigation behavior
      window.location.href = href;
    }
  };

  if (!canView) {
    return null; // Don't render if user can't view
  }

  return (
    <Card className={`hover:shadow-md transition-shadow ${className || ''}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            {canEdit && (
              <Badge variant="secondary">
                Editable
              </Badge>
            )}
            {isSystem && (
              <Badge variant="outline">
                System
              </Badge>
            )}
            {subscriptionTier && (
              <Badge variant="outline" className="text-xs">
                {subscriptionTier}
              </Badge>
            )}
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Settings Count */}
          {settingsCount !== undefined && (
            <div className="text-sm text-muted-foreground">
              {settingsCount} setting{settingsCount !== 1 ? 's' : ''}
            </div>
          )}

          {/* Last Modified */}
          {lastModified && (
            <div className="text-xs text-muted-foreground">
              Last modified: {lastModified.toLocaleDateString()}
            </div>
          )}

          {/* Permission Info */}
          {requiredPermission && (
            <div className="text-xs text-muted-foreground">
              Requires: {requiredPermission}
            </div>
          )}

          {/* Action Button */}
          <Button 
            variant="outline" 
            className="w-full"
            onClick={handleClick}
            disabled={!canEdit && !canView}
          >
            {canEdit ? 'Configure' : 'View'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Settings Card Grid Component
interface SettingsCardGridProps {
  children: React.ReactNode;
  className?: string;
}

export function SettingsCardGrid({ children, className }: SettingsCardGridProps) {
  return (
    <div className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${className || ''}`}>
      {children}
    </div>
  );
}

// Settings Card with Loading State
interface SettingsCardLoadingProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function SettingsCardLoading({ title, description, icon: Icon }: SettingsCardLoadingProps) {
  return (
    <Card className="animate-pulse">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-4 bg-muted rounded" />
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-10 bg-muted rounded" />
        </div>
      </CardContent>
    </Card>
  );
}

// Settings Card with Error State
interface SettingsCardErrorProps {
  title: string;
  description: string;
  icon: LucideIcon;
  error: string;
  onRetry?: () => void;
}

export function SettingsCardError({ 
  title, 
  description, 
  icon: Icon, 
  error, 
  onRetry 
}: SettingsCardErrorProps) {
  return (
    <Card className="border-destructive/20 bg-destructive/5">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Icon className="h-5 w-5 text-destructive" />
          <CardTitle className="text-lg text-destructive">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-sm text-destructive">
            {error}
          </div>
          {onRetry && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={onRetry}
            >
              Try Again
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
} 