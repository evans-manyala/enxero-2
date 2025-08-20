"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { Search, Plus, Route, Calendar, Edit, Trash2, Play } from 'lucide-react';
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import Link from "next/link";

interface PatrolRoute {
  id: string;
  name: string;
  description: string;
  checkpoints: number;
  assignedGuards: number;
  schedule: string;
  status: 'active' | 'inactive' | 'completed';
  performance: {
    completionRate: number;
    averageTime: string;
    lastCompleted: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const columns = [
  {
    key: "name",
    header: "Route Name",
    cell: (item: PatrolRoute) => (
      <div className="font-medium">{item.name}</div>
    ),
  },
  {
    key: "checkpoints",
    header: "Checkpoints",
    cell: (item: PatrolRoute) => (
      <Badge variant="outline">{item.checkpoints}</Badge>
    ),
  },
  {
    key: "assignedGuards",
    header: "Assigned Guards",
    cell: (item: PatrolRoute) => (
      <Badge variant="outline">{item.assignedGuards}</Badge>
    ),
  },
  {
    key: "schedule",
    header: "Schedule",
    cell: (item: PatrolRoute) => (
      <div className="text-sm text-muted-foreground">{item.schedule}</div>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (item: PatrolRoute) => {
      const status = item.status;
      const getStatusColor = (status: string) => {
        switch (status) {
          case 'active':
            return 'bg-green-100 text-green-800';
          case 'inactive':
            return 'bg-gray-100 text-gray-800';
          case 'completed':
            return 'bg-blue-100 text-blue-800';
          default:
            return 'bg-gray-100 text-gray-800';
        }
      };
      return <Badge className={getStatusColor(status)}>{status}</Badge>;
    },
  },
  {
    key: "performance.completionRate",
    header: "Completion Rate",
    cell: (item: PatrolRoute) => (
      <div className="text-sm font-medium">{item.performance.completionRate}%</div>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (_item: PatrolRoute) => (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">
          <Edit className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Play className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function RoutesPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [performanceFilter, setPerformanceFilter] = useState("all");

  // Mock data for demonstration
  const mockRoutes: PatrolRoute[] = [
    {
      id: "route-1",
      name: "North Wing Route",
      description: "Complete patrol of north wing including main entrance",
      checkpoints: 8,
      assignedGuards: 2,
      schedule: "Daily 6:00 AM - 10:00 PM",
      status: 'active',
      performance: {
        completionRate: 95,
        averageTime: "45 min",
        lastCompleted: new Date()
      },
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date()
    },
    {
      id: "route-2",
      name: "South Wing Route",
      description: "Patrol of south wing and parking area",
      checkpoints: 6,
      assignedGuards: 1,
      schedule: "Daily 8:00 AM - 6:00 PM",
      status: 'active',
      performance: {
        completionRate: 88,
        averageTime: "35 min",
        lastCompleted: new Date(Date.now() - 24 * 60 * 60 * 1000)
      },
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date()
    },
    {
      id: "route-3",
      name: "Night Security Route",
      description: "Overnight security patrol",
      checkpoints: 4,
      assignedGuards: 1,
      schedule: "Daily 10:00 PM - 6:00 AM",
      status: 'inactive',
      performance: {
        completionRate: 92,
        averageTime: "25 min",
        lastCompleted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date()
    }
  ];

  // Use mock data directly instead of hook data
  const routes = mockRoutes;

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         route.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || route.status === statusFilter;
    const matchesPerformance = performanceFilter === "all" || 
                              (performanceFilter === "high" && route.performance.completionRate >= 90) ||
                              (performanceFilter === "medium" && route.performance.completionRate >= 70 && route.performance.completionRate < 90) ||
                              (performanceFilter === "low" && route.performance.completionRate < 70);
    
    return matchesSearch && matchesStatus && matchesPerformance;
  });

  const totalRoutes = routes.length;
  const activeRoutes = routes.filter(route => route.status === 'active').length;
  const averageCompletionRate = routes.reduce((sum, route) => sum + route.performance.completionRate, 0) / routes.length;

  return (
    <PatrolPermissionGate permission="read:routes">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Patrol Routes</h1>
            <p className="text-muted-foreground">Manage patrol routes and guard assignments</p>
          </div>
          <PatrolPermissionGate permission="create:routes">
            <Link href="/workspace/patrols/routes/create">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Route
              </Button>
            </Link>
          </PatrolPermissionGate>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search routes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={performanceFilter}
            onChange={(e) => setPerformanceFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Performance</option>
            <option value="high">High (≥90%)</option>
            <option value="medium">Medium (70-89%)</option>
            <option value="low">Low (&lt;70%)</option>
          </select>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Routes</CardTitle>
              <Route className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalRoutes}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Routes</CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeRoutes}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Completion Rate</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageCompletionRate.toFixed(1)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Routes Table */}
        <Card>
          <CardHeader>
            <CardTitle>Patrol Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={filteredRoutes}
            />
          </CardContent>
        </Card>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 