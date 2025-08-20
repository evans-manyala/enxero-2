import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { AlertCircle, Shield, ArrowLeft, Lock, UserX } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AccessDeniedProps {
  message?: string;
  title?: string;
  description?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  className?: string;
  permission?: string;
  role?: string;
  showRequestAccess?: boolean;
  showContactAdmin?: boolean;
  variant?: 'default' | 'patrol' | 'critical';
}

export function AccessDenied({ 
  message = "You don't have permission to access this resource",
  title = "Access Denied",
  description = "You don't have the required permissions to view this page. Contact your administrator for access.",
  showBackButton = true,
  onBack,
  className,
  permission,
  role,
  showRequestAccess = true,
  showContactAdmin = true,
  variant = 'default'
}: AccessDeniedProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'patrol':
        return {
          card: "border-orange-200 bg-orange-50/50",
          icon: "bg-orange-100 text-orange-600",
          title: "text-orange-800",
          badge: "bg-orange-100 text-orange-700 border-orange-200"
        };
      case 'critical':
        return {
          card: "border-red-200 bg-red-50/50",
          icon: "bg-red-100 text-red-600",
          title: "text-red-800",
          badge: "bg-red-100 text-red-700 border-red-200"
        };
      default:
        return {
          card: "border-destructive/20 bg-destructive/5",
          icon: "bg-destructive/10 text-destructive",
          title: "text-destructive",
          badge: "bg-muted text-muted-foreground border-border"
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <div className={`flex items-center justify-center min-h-[400px] p-4 ${className || ''}`}>
      <Card className={`w-full max-w-md ${styles.card}`}>
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className={`p-3 rounded-full ${styles.icon}`}>
              {variant === 'patrol' ? (
                <Shield className="h-8 w-8" />
              ) : variant === 'critical' ? (
                <Lock className="h-8 w-8" />
              ) : (
                <UserX className="h-8 w-8" />
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <CardTitle className={`text-xl font-semibold ${styles.title}`}>
              {title}
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              {description}
            </CardDescription>
          </div>

          {(permission || role) && (
            <div className="flex flex-wrap gap-2 justify-center">
              {permission && (
                <Badge variant="outline" className={styles.badge}>
                  <Lock className="h-3 w-3 mr-1" />
                  {permission}
                </Badge>
              )}
              {role && (
                <Badge variant="outline" className={styles.badge}>
                  <UserX className="h-3 w-3 mr-1" />
                  {role}
                </Badge>
              )}
            </div>
          )}
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md border">
            <AlertCircle className="h-4 w-4 inline mr-2 text-muted-foreground" />
            {message}
          </div>
          
          <div className="flex flex-col space-y-2">
            {showBackButton && (
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="w-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            )}
            
            {showRequestAccess && (
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/workspace/settings/security'}
                className="w-full"
              >
                <Shield className="h-4 w-4 mr-2" />
                Request Access
              </Button>
            )}

            {showContactAdmin && (
              <Button 
                variant="ghost" 
                onClick={() => window.location.href = '/workspace/settings/help'}
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <AlertCircle className="h-4 w-4 mr-2" />
                Contact Administrator
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 