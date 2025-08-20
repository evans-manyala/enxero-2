"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { MapPin, Users, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { usePatrolData } from "@/hooks/patrol/usePatrolData";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";

interface ActivePatrol {
  id: string;
  guardName: string;
  routeName: string;
  startTime: Date;
  currentCheckpoint: string;
  completedCheckpoints: number;
  totalCheckpoints: number;
  status: 'in-progress' | 'completed' | 'paused';
  location: {
    latitude: number;
    longitude: number;
  };
}

interface SystemStatus {
  totalGuards: number;
  activePatrols: number;
  pendingIncidents: number;
  systemHealth: 'healthy' | 'warning' | 'critical';
}

export default function PatrolDashboard() {
  const { hasPermission } = usePermissions();
  const { activePatrols: _activePatrols, systemStatus: _systemStatus, isLoading: _isLoading } = usePatrolData();
  const [_selectedPatrol, setSelectedPatrol] = useState<ActivePatrol | null>(null);

  // Mock data for demonstration
  const mockActivePatrols: ActivePatrol[] = [
    {
      id: "patrol-1",
      guardName: "John Smith",
      routeName: "North Wing Route",
      startTime: new Date(),
      currentCheckpoint: "Main Gate",
      completedCheckpoints: 3,
      totalCheckpoints: 8,
      status: 'in-progress',
      location: { latitude: -1.2921, longitude: 36.8219 }
    },
    {
      id: "patrol-2",
      guardName: "Sarah Johnson",
      routeName: "South Wing Route",
      startTime: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      currentCheckpoint: "Reception",
      completedCheckpoints: 5,
      totalCheckpoints: 6,
      status: 'in-progress',
      location: { latitude: -1.2921, longitude: 36.8219 }
    }
  ];

  const mockSystemStatus: SystemStatus = {
    totalGuards: 12,
    activePatrols: 2,
    pendingIncidents: 1,
    systemHealth: 'healthy'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSystemHealthColor = (health: string) => {
    switch (health) {
      case 'healthy':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <PatrolPermissionGate permission="read:patrol-dashboard">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Patrol Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time overview of patrol activities and system status
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Clock className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            {hasPermission('create:patrol-routes') && (
              <Button size="sm">
                <MapPin className="mr-2 h-4 w-4" />
                New Route
              </Button>
            )}
          </div>
        </div>

        {/* System Status Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Guards</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockSystemStatus.totalGuards}</div>
              <p className="text-xs text-muted-foreground">
                Available for assignment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Patrols</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockSystemStatus.activePatrols}</div>
              <p className="text-xs text-muted-foreground">
                Currently in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Incidents</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockSystemStatus.pendingIncidents}</div>
              <p className="text-xs text-muted-foreground">
                Require attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Health</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Badge className={getSystemHealthColor(mockSystemStatus.systemHealth)}>
                {mockSystemStatus.systemHealth}
              </Badge>
              <p className="text-xs text-muted-foreground mt-1">
                All systems operational
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Active Patrols */}
        <Card>
          <CardHeader>
            <CardTitle>Active Patrols</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockActivePatrols.map((patrol) => (
                <div
                  key={patrol.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedPatrol(patrol)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium">{patrol.guardName}</h3>
                      <p className="text-sm text-muted-foreground">{patrol.routeName}</p>
                      <p className="text-xs text-muted-foreground">
                        Current: {patrol.currentCheckpoint}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {patrol.completedCheckpoints}/{patrol.totalCheckpoints} checkpoints
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Started {Math.floor((Date.now() - patrol.startTime.getTime()) / 60000)}m ago
                      </p>
                    </div>
                    <Badge className={getStatusColor(patrol.status)}>
                      {patrol.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        {hasPermission('create:incident-reports') && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Report Incident
                </Button>
                <Button variant="outline" size="sm">
                  <MapPin className="mr-2 h-4 w-4" />
                  View Map
                </Button>
                <Button variant="outline" size="sm">
                  <Users className="mr-2 h-4 w-4" />
                  Assign Guards
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 