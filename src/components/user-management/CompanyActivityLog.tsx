'use client';

import React, { useState } from 'react';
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
  XCircle,
  Info,
  Shield,
  Settings,
  Database,
  FileText,
  Users,
  MapPin
} from 'lucide-react';
import { CompanyActivity } from '@/types/business/company';

interface CompanyActivityLogProps {
  activities: CompanyActivity[];
}

export function CompanyActivityLog({ activities }: CompanyActivityLogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [resourceFilter, setResourceFilter] = useState('all');

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.resource.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesAction = actionFilter === 'all' || activity.action.includes(actionFilter);
    const matchesResource = resourceFilter === 'all' || activity.resource === resourceFilter;
    
    return matchesSearch && matchesAction && matchesResource;
  });

  const getActionIcon = (action: string) => {
    if (action.includes('login')) return <Shield className="h-4 w-4 text-blue-600" />;
    if (action.includes('create')) return <CheckCircle className="h-4 w-4 text-green-600" />;
    if (action.includes('update')) return <Settings className="h-4 w-4 text-yellow-600" />;
    if (action.includes('delete')) return <XCircle className="h-4 w-4 text-red-600" />;
    if (action.includes('export')) return <Download className="h-4 w-4 text-purple-600" />;
    if (action.includes('import')) return <Database className="h-4 w-4 text-orange-600" />;
    if (action.includes('view')) return <Eye className="h-4 w-4 text-gray-600" />;
    return <Info className="h-4 w-4 text-gray-600" />;
  };

  const getResourceIcon = (resource: string) => {
    switch (resource) {
      case 'user':
        return <User className="h-4 w-4" />;
      case 'company':
        return <Building2 className="h-4 w-4" />;
      case 'property':
        return <MapPin className="h-4 w-4" />;
      case 'tenant':
        return <Users className="h-4 w-4" />;
      case 'report':
        return <FileText className="h-4 w-4" />;
      case 'settings':
        return <Settings className="h-4 w-4" />;
      default:
        return <Database className="h-4 w-4" />;
    }
  };

  const getActionBadge = (action: string) => {
    if (action.includes('login')) return <Badge className="bg-blue-100 text-blue-800">Login</Badge>;
    if (action.includes('create')) return <Badge className="bg-green-100 text-green-800">Create</Badge>;
    if (action.includes('update')) return <Badge className="bg-yellow-100 text-yellow-800">Update</Badge>;
    if (action.includes('delete')) return <Badge className="bg-red-100 text-red-800">Delete</Badge>;
    if (action.includes('export')) return <Badge className="bg-purple-100 text-purple-800">Export</Badge>;
    if (action.includes('import')) return <Badge className="bg-orange-100 text-orange-800">Import</Badge>;
    if (action.includes('view')) return <Badge className="bg-gray-100 text-gray-800">View</Badge>;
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
      case 'tenant':
        return <Badge className="bg-orange-100 text-orange-800">Tenant</Badge>;
      case 'report':
        return <Badge className="bg-yellow-100 text-yellow-800">Report</Badge>;
      case 'settings':
        return <Badge className="bg-gray-100 text-gray-800">Settings</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{resource}</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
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

  const getUniqueActions = () => {
    const actions = activities.map(activity => activity.action);
    return [...new Set(actions)].sort();
  };

  const getUniqueResources = () => {
    const resources = activities.map(activity => activity.resource);
    return [...new Set(resources)].sort();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Activity Log</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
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
              {getUniqueActions().map(action => (
                <SelectItem key={action} value={action}>
                  {action}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={resourceFilter} onValueChange={setResourceFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Resource" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Resources</SelectItem>
              {getUniqueResources().map(resource => (
                <SelectItem key={resource} value={resource}>
                  {resource}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Resource</TableHead>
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
                        {activity.userName?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{activity.userName || 'System'}</div>
                      <div className="text-sm text-muted-foreground">
                        {activity.userId || 'System Action'}
                      </div>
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
                  <div className="flex items-center gap-2">
                    {getResourceIcon(activity.resource)}
                    {getResourceBadge(activity.resource)}
                    {activity.resourceId && (
                      <span className="text-sm text-muted-foreground">
                        #{activity.resourceId}
                      </span>
                    )}
                  </div>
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
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        View User Profile
                      </DropdownMenuItem>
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
  );
}
