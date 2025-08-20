"use client";


import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Users, Clock, CheckCircle, AlertTriangle, MapPin, Calendar } from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useAnalytics } from "@/hooks/patrol/useAnalytics";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";

interface PerformanceData {
  totalPatrols: number;
  completedPatrols: number;
  averageCompletionTime: number;
  guardEfficiency: number;
  routeOptimization: number;
  incidentResponseTime: number;
  complianceRate: number;
}

interface GuardMetrics {
  id: string;
  name: string;
  completedPatrols: number;
  averageTime: number;
  efficiency: number;
  incidents: number;
  lastActive: Date;
}

interface RouteAnalytics {
  id: string;
  name: string;
  completionRate: number;
  averageTime: number;
  guardSatisfaction: number;
  incidents: number;
}

export default function AnalyticsPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { performanceData: _performanceData, guardMetrics: _guardMetrics, routeAnalytics: _routeAnalytics, isLoading: _isLoading } = useAnalytics();

  // Mock data for demonstration
  const mockPerformanceData: PerformanceData = {
    totalPatrols: 156,
    completedPatrols: 142,
    averageCompletionTime: 45,
    guardEfficiency: 87,
    routeOptimization: 92,
    incidentResponseTime: 8,
    complianceRate: 94
  };

  const mockGuardMetrics: GuardMetrics[] = [
    {
      id: "guard-1",
      name: "John Smith",
      completedPatrols: 45,
      averageTime: 42,
      efficiency: 92,
      incidents: 2,
      lastActive: new Date()
    },
    {
      id: "guard-2",
      name: "Sarah Johnson",
      completedPatrols: 38,
      averageTime: 48,
      efficiency: 85,
      incidents: 1,
      lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: "guard-3",
      name: "Mike Wilson",
      completedPatrols: 52,
      averageTime: 39,
      efficiency: 95,
      incidents: 0,
      lastActive: new Date(Date.now() - 1 * 60 * 60 * 1000)
    }
  ];

  const mockRouteAnalytics: RouteAnalytics[] = [
    {
      id: "route-1",
      name: "North Wing Route",
      completionRate: 95,
      averageTime: 45,
      guardSatisfaction: 88,
      incidents: 1
    },
    {
      id: "route-2",
      name: "South Wing Route",
      completionRate: 88,
      averageTime: 52,
      guardSatisfaction: 82,
      incidents: 2
    },
    {
      id: "route-3",
      name: "Night Security Route",
      completionRate: 92,
      averageTime: 38,
      guardSatisfaction: 90,
      incidents: 0
    }
  ];

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCompletionRateColor = (rate: number) => {
    if (rate >= 90) return 'bg-green-100 text-green-800';
    if (rate >= 80) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <PatrolPermissionGate permission="read:analytics">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Patrol Analytics</h1>
            <p className="text-muted-foreground">Comprehensive performance metrics and insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Last 30 Days
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patrols</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPerformanceData.totalPatrols}</div>
              <p className="text-xs text-muted-foreground">
                {mockPerformanceData.completedPatrols} completed
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Completion Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPerformanceData.averageCompletionTime} min</div>
              <p className="text-xs text-muted-foreground">
                Target: 50 min
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Guard Efficiency</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getEfficiencyColor(mockPerformanceData.guardEfficiency)}`}>
                {mockPerformanceData.guardEfficiency}%
              </div>
              <p className="text-xs text-muted-foreground">
                +5% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPerformanceData.complianceRate}%</div>
              <p className="text-xs text-muted-foreground">
                Meeting standards
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Route Optimization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Route Optimization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Route Efficiency</span>
                  <Badge className={getCompletionRateColor(mockPerformanceData.routeOptimization)}>
                    {mockPerformanceData.routeOptimization}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Incident Response</span>
                  <span className="text-sm font-medium">{mockPerformanceData.incidentResponseTime} min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Guard Satisfaction</span>
                  <span className="text-sm font-medium">4.2/5.0</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <div>
                    <div className="font-medium text-sm">Patrol Completed</div>
                    <div className="text-xs text-muted-foreground">North Wing Route - John Smith</div>
                  </div>
                  <span className="text-xs text-muted-foreground">2 min ago</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                  <div>
                    <div className="font-medium text-sm">Incident Reported</div>
                    <div className="text-xs text-muted-foreground">Broken Camera - Sarah Johnson</div>
                  </div>
                  <span className="text-xs text-muted-foreground">15 min ago</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                  <div>
                    <div className="font-medium text-sm">Alert Responded</div>
                    <div className="text-xs text-muted-foreground">Random Check - Mike Wilson</div>
                  </div>
                  <span className="text-xs text-muted-foreground">1 hour ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Guard Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Guard Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockGuardMetrics.map((guard) => (
                <div key={guard.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium">{guard.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {guard.completedPatrols} patrols completed
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-sm font-medium">{guard.averageTime} min</div>
                      <div className="text-xs text-muted-foreground">Avg Time</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-sm font-medium ${getEfficiencyColor(guard.efficiency)}`}>
                        {guard.efficiency}%
                      </div>
                      <div className="text-xs text-muted-foreground">Efficiency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium">{guard.incidents}</div>
                      <div className="text-xs text-muted-foreground">Incidents</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Route Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Route Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRouteAnalytics.map((route) => (
                <div key={route.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{route.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {route.averageTime} min average time
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <Badge className={getCompletionRateColor(route.completionRate)}>
                        {route.completionRate}%
                      </Badge>
                      <div className="text-xs text-muted-foreground">Completion</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium">{route.guardSatisfaction}%</div>
                      <div className="text-xs text-muted-foreground">Satisfaction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium">{route.incidents}</div>
                      <div className="text-xs text-muted-foreground">Incidents</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 