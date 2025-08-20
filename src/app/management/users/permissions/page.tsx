'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/unified';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import {
  Shield,
  Users,
  Settings,
  Building2,
  FileText,
  Database,
  Activity,
  Filter,
  Plus,
  Lock,
  CheckCircle,
  XCircle,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';

interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  category: string;
  isActive: boolean;
}

export default function PermissionsPage() {
  const _router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Check if user can access permission management
  if (!hasPermission('manage:users')) {
    return <AccessDenied message="You do not have permission to access permission management" />;
  }

  // Mock data
  const mockPermissions: Permission[] = [
    // User Management
    { id: 'perm-1', name: 'Manage Users', description: 'Create, edit, and delete users', resource: 'users', action: 'manage', category: 'User Management', isActive: true },
    { id: 'perm-2', name: 'View Users', description: 'View user profiles and information', resource: 'users', action: 'view', category: 'User Management', isActive: true },
    
    // Property Management
    { id: 'perm-3', name: 'Manage Properties', description: 'Create, edit, and delete properties', resource: 'properties', action: 'manage', category: 'Property Management', isActive: true },
    { id: 'perm-4', name: 'View Properties', description: 'View property information', resource: 'properties', action: 'view', category: 'Property Management', isActive: true },
    
    // Tenant Management
    { id: 'perm-5', name: 'Manage Tenants', description: 'Create, edit, and delete tenants', resource: 'tenants', action: 'manage', category: 'Tenant Management', isActive: true },
    { id: 'perm-6', name: 'View Tenants', description: 'View tenant information', resource: 'tenants', action: 'view', category: 'Tenant Management', isActive: true },
    
    // Reports
    { id: 'perm-7', name: 'View Reports', description: 'Access to reports and analytics', resource: 'reports', action: 'view', category: 'Reports', isActive: true },
    { id: 'perm-8', name: 'Export Reports', description: 'Export reports and data', resource: 'reports', action: 'export', category: 'Reports', isActive: true },
    
    // Settings
    { id: 'perm-9', name: 'Manage Settings', description: 'Modify system settings', resource: 'settings', action: 'manage', category: 'Settings', isActive: true },
    { id: 'perm-10', name: 'View Settings', description: 'View system settings', resource: 'settings', action: 'view', category: 'Settings', isActive: true },
    
    // System
    { id: 'perm-11', name: 'System Access', description: 'Full system access', resource: 'system', action: 'admin', category: 'System', isActive: true },
    { id: 'perm-12', name: 'Data Export', description: 'Export system data', resource: 'data', action: 'export', category: 'System', isActive: true }
  ];

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? 
      <Badge className="bg-green-100 text-green-800">Active</Badge> : 
      <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
  };

  const getPermissionIcon = (category: string) => {
    switch (category) {
      case 'User Management':
        return <Users className="h-4 w-4" />;
      case 'Property Management':
        return <Building2 className="h-4 w-4" />;
      case 'Tenant Management':
        return <Users className="h-4 w-4" />;
      case 'Reports':
        return <FileText className="h-4 w-4" />;
      case 'Settings':
        return <Settings className="h-4 w-4" />;
      case 'System':
        return <Database className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getUniqueCategories = () => {
    const categories = mockPermissions.map(perm => perm.category);
    return [...new Set(categories)].sort();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Permissions</h1>
          <p className="text-muted-foreground">
            Manage system permissions and their associated resources
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Permission
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Permissions</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPermissions.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockPermissions.filter(p => p.isActive).length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getUniqueCategories().length}</div>
            <p className="text-xs text-muted-foreground">
              Permission categories
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Permissions</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPermissions.filter(p => p.isActive).length}</div>
            <p className="text-xs text-muted-foreground">
              Currently enabled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactive Permissions</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPermissions.filter(p => !p.isActive).length}</div>
            <p className="text-xs text-muted-foreground">
              Currently disabled
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Permissions</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search permissions..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="pl-10 w-[300px]"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Permission</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPermissions
                .filter(perm => 
                  perm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  perm.description.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((permission) => (
                <TableRow key={permission.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{permission.name}</div>
                      <div className="text-sm text-muted-foreground">{permission.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getPermissionIcon(permission.category)}
                      <span className="text-sm">{permission.category}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {permission.resource}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {permission.action}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(permission.isActive)}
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
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Permission
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Shield className="mr-2 h-4 w-4" />
                          View Roles
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Permission
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
