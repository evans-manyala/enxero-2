'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Activity,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Download,
  Calendar,
  User,
  Building2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Info,
  Shield,
  Settings,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';

interface ActivityLogEntry {
  id: string;
  companyId: string;
  companyName: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'user' | 'company' | 'property' | 'tenant' | 'system' | 'security' | 'billing';
}

export default function ActivityLogsPage() {
  const _router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');

  if (!hasPermission('manage:users')) {
    return <AccessDenied message="You do not have permission to access activity logs" />;
  }

  // Mock data
  const mockActivityLogs: ActivityLogEntry[] = [
    {
      id: 'activity-1',
      companyId: 'company-1',
      companyName: 'Acme Corporation',
      userId: 'user-1',
      userName: 'John Doe',
      userEmail: 'john.doe@acme.com',
      action: 'user.login',
      resource: 'user',
      resourceId: 'user-1',
      ipAddress: '192.168.1.100',
      timestamp: new Date('2024-01-15T10:30:00Z'),
      severity: 'low',
      category: 'user'
    },
    {
      id: 'activity-2',
      companyId: 'company-1',
      companyName: 'Acme Corporation',
      userId: 'user-1',
      userName: 'John Doe',
      userEmail: 'john.doe@acme.com',
      action: 'user.create',
      resource: 'user',
      resourceId: 'user-5',
      details: { email: 'newuser@acme.com', role: 'manager' },
      ipAddress: '192.168.1.100',
      timestamp: new Date('2024-01-15T11:15:00Z'),
      severity: 'medium',
      category: 'user'
    },
    {
      id: 'activity-3',
      companyId: 'company-2',
      companyName: 'Skyline Properties',
      userId: 'user-3',
      userName: 'Sarah Johnson',
      userEmail: 'sarah.johnson@skyline.com',
      action: 'company.settings.update',
      resource: 'company',
      resourceId: 'company-2',
      details: { setting: 'billing_cycle', oldValue: 'monthly', newValue: 'yearly' },
      ipAddress: '192.168.1.200',
      timestamp: new Date('2024-01-15T09:45:00Z'),
      severity: 'medium',
      category: 'company'
    }
  ];

  const filteredActivities = mockActivityLogs.filter(activity => {
    const matchesSearch = activity.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.companyName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAction = actionFilter === 'all' || activity.action.includes(actionFilter);
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter;
    const matchesSeverity = severityFilter === 'all' || activity.severity === severityFilter;

    return matchesSearch && matchesAction && matchesCategory && matchesSeverity;
  });

  const getActionIcon = (action: string) => {
    if (action.includes('login')) return <Shield className="h-4 w-4 text-blue-600" />;
    if (action.includes('create')) return <CheckCircle className="h-4 w-4 text-green-600" />;
    if (action.includes('update')) return <Settings className="h-4 w-4 text-yellow-600" />;
    if (action.includes('delete')) return <XCircle className="h-4 w-4 text-red-600" />;
    return <Info className="h-4 w-4 text-gray-600" />;
  };

  const getActionBadge = (action: string) => {
    if (action.includes('login')) return <Badge className="bg-blue-100 text-blue-800">Login</Badge>;
    if (action.includes('create')) return <Badge className="bg-green-100 text-green-800">Create</Badge>;
    if (action.includes('update')) return <Badge className="bg-yellow-100 text-yellow-800">Update</Badge>;
    if (action.includes('delete')) return <Badge className="bg-red-100 text-red-800">Delete</Badge>;
    return <Badge className="bg-gray-100 text-gray-800">{action}</Badge>;
  };

  const getResourceBadge = (resource: string) => {
    switch (resource) {
      case 'user':
        return <Badge className="bg-blue-100 text-blue-800">User</Badge>;
      case 'company':
        return <Badge className="bg-green-100 text-green-800">Company</Badge>;
      case 'property':
        return <Badge className="bg-purple-100 text-purple-800">Property</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{resource}</Badge>;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case 'critical':
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{severity}</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatRelativeTime = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activity Logs</h1>
          <p className="text-muted-foreground">
            Monitor and track all user and system activities across the platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockActivityLogs.length}</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Events</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">0</div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">0</div>
            <p className="text-xs text-muted-foreground">
              Monitor closely
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Events</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">0</div>
            <p className="text-xs text-muted-foreground">
              Security related
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Activity Table */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="login">Login</SelectItem>
                <SelectItem value="create">Create</SelectItem>
                <SelectItem value="update">Update</SelectItem>
                <SelectItem value="delete">Delete</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="company">Company</SelectItem>
                <SelectItem value="property">Property</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="security">Security</SelectItem>
              </SelectContent>
            </Select>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User/Company</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredActivities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {activity.userName?.[0] || activity.companyName[0] || 'S'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">
                          {activity.userName || 'System'}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {activity.companyName}
                        </div>
                        {activity.userEmail && (
                          <div className="text-xs text-muted-foreground">
                            {activity.userEmail}
                          </div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getActionIcon(activity.action)}
                      {getActionBadge(activity.action)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getResourceBadge(activity.resource)}
                  </TableCell>
                  <TableCell>
                    {getSeverityBadge(activity.severity)}
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs">
                      {activity.details ? (
                        <div className="text-sm">
                          {Object.entries(activity.details).map(([key, value]) => (
                            <div key={key} className="text-muted-foreground">
                              <span className="font-medium">{key}:</span> {String(value)}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">No details</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-mono text-muted-foreground">
                      {activity.ipAddress || 'N/A'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        {formatDate(activity.timestamp)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatRelativeTime(activity.timestamp)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        {activity.userId && (
                          <DropdownMenuItem>
                            <User className="mr-2 h-4 w-4" />
                            View User Profile
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>
                          <Building2 className="mr-2 h-4 w-4" />
                          View Company
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Export Activity
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredActivities.length === 0 && (
            <div className="text-center py-8">
              <Activity className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-sm font-medium">No activities found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
