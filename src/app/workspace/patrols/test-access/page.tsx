"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';

import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { AccessDenied } from "@/components/ui/access-denied";
import { Shield, Lock, UserX } from "lucide-react";

export default function TestAccessPage() {
  return (
    <div className="space-y-8 p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Access Control Test Page</h1>
        <p className="text-muted-foreground">
          This page demonstrates the styled access denied messages for different permission scenarios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Test Dashboard Access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Dashboard Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="read:patrol-dashboard"
              variant="patrol"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to view the patrol dashboard.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>

        {/* Test Analytics Access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserX className="h-5 w-5" />
              Analytics Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="read:analytics"
              variant="critical"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to view analytics.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>

        {/* Test Checkpoint Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Checkpoint Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="create:checkpoints"
              variant="patrol"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to create checkpoints.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>

        {/* Test Route Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Route Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="create:routes"
              variant="patrol"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to create routes.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>

        {/* Test Incident Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserX className="h-5 w-5" />
              Incident Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="create:incidents"
              variant="critical"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to create incidents.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>

        {/* Test Reports Access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Reports Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatrolPermissionGate 
              permission="read:patrol-reports"
              variant="patrol"
            >
              <div className="text-center p-4">
                <p className="text-green-600 font-medium">✅ Access Granted</p>
                <p className="text-sm text-muted-foreground mt-2">
                  You have permission to view reports.
                </p>
              </div>
            </PatrolPermissionGate>
          </CardContent>
        </Card>
      </div>

      {/* Direct Access Denied Examples */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Direct Access Denied Examples</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Default Variant</CardTitle>
            </CardHeader>
            <CardContent>
              <AccessDenied
                title="General Access Denied"
                description="This is the default access denied message."
                message="You don't have permission to access this resource."
                variant="default"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Patrol Variant</CardTitle>
            </CardHeader>
            <CardContent>
              <AccessDenied
                title="Patrol Access Denied"
                description="This is a patrol-specific access denied message."
                message="Patrol management requires supervisor permissions."
                permission="create:checkpoints"
                role="guard"
                variant="patrol"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Critical Variant</CardTitle>
            </CardHeader>
            <CardContent>
              <AccessDenied
                title="Critical Access Denied"
                description="This is a critical access denied message."
                message="This feature requires elevated security clearance."
                permission="read:analytics"
                role="guard"
                variant="critical"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Message</CardTitle>
            </CardHeader>
            <CardContent>
              <AccessDenied
                title="Custom Access Denied"
                description="This shows a custom access denied message."
                message="This is a custom message with specific details."
                permission="admin:system"
                role="user"
                variant="patrol"
                showRequestAccess={false}
                showContactAdmin={true}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Style Guide Reference */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Style Guide Reference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-blue-700 space-y-2">
            <p><strong>Default Variant:</strong> Uses destructive colors (red) for general access denied</p>
            <p><strong>Patrol Variant:</strong> Uses orange colors for patrol-specific access denied</p>
            <p><strong>Critical Variant:</strong> Uses red colors for critical security access denied</p>
            <p><strong>Features:</strong> Permission badges, role display, contextual messaging</p>
            <p><strong>Actions:</strong> Back button, request access, contact administrator</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 