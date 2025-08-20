"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { Search, Plus, Bell, AlertTriangle, CheckCircle, Clock, Edit, Trash2 } from 'lucide-react';
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useAlerts } from "@/hooks/patrol/useAlerts";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import { toast } from "sonner";

interface AlertConfig {
  id: string;
  name: string;
  triggerType: 'random' | 'scheduled' | 'manual';
  checkpoints: string[];
  frequency: number; // minutes
  message: string;
  isActive: boolean;
  responseTime: number; // average response time in minutes
  effectiveness: number; // percentage
  lastTriggered: Date;
  createdAt: Date;
}

interface ActiveAlert {
  id: string;
  configId: string;
  guardName: string;
  checkpointName: string;
  triggeredAt: Date;
  status: 'pending' | 'responded' | 'ignored';
  responseTime?: number;
}

const columns = [
  {
    key: "name",
    header: "Alert Name",
    cell: (item: AlertConfig) => (
      <div className="font-medium">{item.name}</div>
    ),
  },
  {
    key: "triggerType",
    header: "Type",
    cell: (item: AlertConfig) => {
      const type = item.triggerType;
      const getTypeColor = (type: string) => {
        switch (type) {
          case 'random':
            return 'bg-blue-100 text-blue-800';
          case 'scheduled':
            return 'bg-green-100 text-green-800';
          case 'manual':
            return 'bg-orange-100 text-orange-800';
          default:
            return 'bg-gray-100 text-gray-800';
        }
      };
      return <Badge className={getTypeColor(type)}>{type}</Badge>;
    },
  },
  {
    key: "frequency",
    header: "Frequency",
    cell: (item: AlertConfig) => (
      <div className="text-sm">{item.frequency} min</div>
    ),
  },
  {
    key: "isActive",
    header: "Status",
    cell: (item: AlertConfig) => {
      const isActive = item.isActive;
      return (
        <Badge className={isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
          {isActive ? 'Active' : 'Inactive'}
        </Badge>
      );
    },
  },
  {
    key: "effectiveness",
    header: "Effectiveness",
    cell: (item: AlertConfig) => (
      <div className="text-sm font-medium">{item.effectiveness}%</div>
    ),
  },
  {
    key: "lastTriggered",
    header: "Last Triggered",
    cell: (item: AlertConfig) => (
      <div className="text-sm text-muted-foreground">
        {item.lastTriggered?.toLocaleDateString() || 'Never'}
      </div>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (_item: AlertConfig) => (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">
          <Edit className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Bell className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function AlertsPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { isLoading: _isLoading } = useAlerts();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data for demonstration
  const mockAlertConfigs: AlertConfig[] = [
    {
      id: "alert-1",
      name: "Random Security Check",
      triggerType: 'random',
      checkpoints: ['Main Gate', 'Reception', 'Parking'],
      frequency: 30,
      message: "Please proceed to the nearest checkpoint for a security verification.",
      isActive: true,
      responseTime: 5,
      effectiveness: 95,
      lastTriggered: new Date(Date.now() - 2 * 60 * 60 * 1000),
      createdAt: new Date('2024-01-01')
    },
    {
      id: "alert-2",
      name: "Scheduled Perimeter Check",
      triggerType: 'scheduled',
      checkpoints: ['North Gate', 'South Gate', 'East Gate'],
      frequency: 120,
      message: "Scheduled perimeter security check required.",
      isActive: true,
      responseTime: 8,
      effectiveness: 88,
      lastTriggered: new Date(Date.now() - 4 * 60 * 60 * 1000),
      createdAt: new Date('2024-01-05')
    },
    {
      id: "alert-3",
      name: "Emergency Response Test",
      triggerType: 'manual',
      checkpoints: ['All Checkpoints'],
      frequency: 0,
      message: "Emergency response test - please acknowledge immediately.",
      isActive: false,
      responseTime: 3,
      effectiveness: 100,
      lastTriggered: new Date(Date.now() - 24 * 60 * 60 * 1000),
      createdAt: new Date('2024-01-10')
    }
  ];

  const mockActiveAlerts: ActiveAlert[] = [
    {
      id: "active-1",
      configId: "alert-1",
      guardName: "John Smith",
      checkpointName: "Main Gate",
      triggeredAt: new Date(Date.now() - 10 * 60 * 1000),
      status: 'responded',
      responseTime: 5
    },
    {
      id: "active-2",
      configId: "alert-2",
      guardName: "Sarah Johnson",
      checkpointName: "North Gate",
      triggeredAt: new Date(Date.now() - 5 * 60 * 1000),
      status: 'pending'
    }
  ];

  // Use mock data directly instead of hook data
  const alertConfigs = mockAlertConfigs;
  const _activeAlerts = mockActiveAlerts;

  const filteredConfigs = alertConfigs.filter(config => {
    const matchesSearch = config.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         config.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || config.triggerType === typeFilter;
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "active" && config.isActive) ||
                         (statusFilter === "inactive" && !config.isActive);
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalConfigs = mockAlertConfigs.length;
  const activeConfigs = mockAlertConfigs.filter(config => config.isActive).length;
  const pendingAlerts = mockActiveAlerts.filter(alert => alert.status === 'pending').length;
  const averageResponseTime = mockAlertConfigs.reduce((sum, config) => sum + config.responseTime, 0) / mockAlertConfigs.length;

  const _handleSendManualAlert = (_configId: string) => {
    toast.success("Manual alert sent successfully");
  };

  return (
    <PatrolPermissionGate permission="read:alerts">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Alert Management</h1>
              <p className="text-muted-foreground">Configure and monitor random alert system</p>
            </div>
            <PatrolPermissionGate permission="create:alerts">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Alert
              </Button>
            </PatrolPermissionGate>
          </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Types</option>
            <option value="random">Random</option>
            <option value="scheduled">Scheduled</option>
            <option value="manual">Manual</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Configs</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalConfigs}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Configs</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeConfigs}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingAlerts}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageResponseTime.toFixed(1)} min</div>
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts */}
        {mockActiveAlerts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockActiveAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge className={alert.status === 'pending' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                        {alert.status}
                      </Badge>
                      <div>
                        <div className="font-medium">{alert.guardName}</div>
                        <div className="text-sm text-muted-foreground">{alert.checkpointName}</div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {alert.triggeredAt.toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Alert Configurations */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Configurations</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={filteredConfigs}
            />
          </CardContent>
        </Card>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 