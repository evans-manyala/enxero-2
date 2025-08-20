import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Activity, Download, Search, Clock, User } from 'lucide-react';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';

interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  details: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  success: boolean;
}

interface AuditLogsProps {
  logs?: AuditLog[];
  isLoading?: boolean;
}

export function AuditLogs({ logs = [], isLoading = false }: AuditLogsProps) {
  const { hasPermission } = usePermissions({
    userId: 'user-1',
    companyId: 'company-1'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [resourceFilter, setResourceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock audit logs data
  const mockLogs: AuditLog[] = [
    {
      id: '1',
      userId: 'user-1',
      userName: 'John Doe',
      action: 'create',
      resource: 'user_management',
      details: 'Created new user: jane.smith@example.com',
      timestamp: new Date('2024-01-15T10:30:00'),
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      success: true
    },
    {
      id: '2',
      userId: 'user-2',
      userName: 'Jane Smith',
      action: 'update',
      resource: 'role_management',
      details: 'Updated role permissions for settings-admin',
      timestamp: new Date('2024-01-15T09:15:00'),
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0...',
      success: true
    },
    {
      id: '3',
      userId: 'user-1',
      userName: 'John Doe',
      action: 'delete',
      resource: 'user_management',
      details: 'Failed to delete user: Invalid permissions',
      timestamp: new Date('2024-01-15T08:45:00'),
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      success: false
    },
    {
      id: '4',
      userId: 'user-3',
      userName: 'Bob Johnson',
      action: 'read',
      resource: 'audit_logs',
      details: 'Viewed audit logs for user management',
      timestamp: new Date('2024-01-14T16:20:00'),
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0...',
      success: true
    }
  ];

  const allLogs = logs.length > 0 ? logs : mockLogs;

  // Filter logs
  const filteredLogs = allLogs.filter(log => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!log.userName.toLowerCase().includes(query) && 
          !log.details.toLowerCase().includes(query) &&
          !log.resource.toLowerCase().includes(query)) {
        return false;
      }
    }

    if (actionFilter !== 'all' && log.action !== actionFilter) {
      return false;
    }

    if (resourceFilter !== 'all' && log.resource !== resourceFilter) {
      return false;
    }

    if (statusFilter !== 'all') {
      const success = statusFilter === 'success';
      if (log.success !== success) {
        return false;
      }
    }

    return true;
  });

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'create':
        return <Badge variant="default">Create</Badge>;
      case 'update':
        return <Badge variant="secondary">Update</Badge>;
      case 'delete':
        return <Badge variant="destructive">Delete</Badge>;
      case 'read':
        return <Badge variant="outline">Read</Badge>;
      default:
        return <Badge variant="outline">{action}</Badge>;
    }
  };

  const getResourceBadge = (resource: string) => {
    switch (resource) {
      case 'user_management':
        return <Badge variant="default">User Management</Badge>;
      case 'role_management':
        return <Badge variant="secondary">Role Management</Badge>;
      case 'permission_matrix':
        return <Badge variant="outline">Permission Matrix</Badge>;
      case 'audit_logs':
        return <Badge variant="outline">Audit Logs</Badge>;
      default:
        return <Badge variant="outline">{resource}</Badge>;
    }
  };

  const getStatusBadge = (success: boolean) => {
    return success ? (
      <Badge variant="default">Success</Badge>
    ) : (
      <Badge variant="destructive">Failed</Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="h-4 bg-muted rounded w-64 animate-pulse" />
          <div className="h-4 bg-muted rounded w-32 animate-pulse" />
        </div>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Audit Logs</h3>
          <p className="text-sm text-muted-foreground">
            Track all user management activities
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {hasPermission('read', 'management') && (
            <Badge variant="secondary">Can View</Badge>
          )}
          {hasPermission('export', 'management') && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-64"
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            <SelectItem value="create">Create</SelectItem>
            <SelectItem value="update">Update</SelectItem>
            <SelectItem value="delete">Delete</SelectItem>
            <SelectItem value="read">Read</SelectItem>
          </SelectContent>
        </Select>
        <Select value={resourceFilter} onValueChange={setResourceFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by resource" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Resources</SelectItem>
            <SelectItem value="user_management">User Management</SelectItem>
            <SelectItem value="role_management">Role Management</SelectItem>
            <SelectItem value="permission_matrix">Permission Matrix</SelectItem>
            <SelectItem value="audit_logs">Audit Logs</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Showing {filteredLogs.length} of {allLogs.length} logs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map(log => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{log.userName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getActionBadge(log.action)}
                    </TableCell>
                    <TableCell>
                      {getResourceBadge(log.resource)}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {log.details}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(log.success)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">
                          {log.timestamp.toLocaleString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {log.ipAddress}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {filteredLogs.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              No audit logs found matching your filters
            </div>
          </CardContent>
        </Card>
      )}


    </div>
  );
} 