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
  Filter,
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isSystemRole: boolean;
  isActive: boolean;
  userCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export default function RolesPage() {
  const _router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Check if user can access role management
  if (!hasPermission('manage:users')) {
    return <AccessDenied message="You do not have permission to access role management" />;
  }

  // Mock data
  const mockRoles: Role[] = [
    {
      id: 'role-1',
      name: 'Super Admin',
      description: 'Full system access with all permissions',
      permissions: ['*'],
      isSystemRole: true,
      isActive: true,
      userCount: 2,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date()
    },
    {
      id: 'role-2',
      name: 'Company Admin',
      description: 'Company-level administration with user management',
      permissions: ['manage:users', 'manage:properties', 'view:reports', 'manage:settings'],
      isSystemRole: false,
      isActive: true,
      userCount: 15,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date()
    },
    {
      id: 'role-3',
      name: 'Property Manager',
      description: 'Property management with tenant oversight',
      permissions: ['manage:properties', 'manage:tenants', 'view:reports'],
      isSystemRole: false,
      isActive: true,
      userCount: 25,
      createdAt: new Date('2023-02-01'),
      updatedAt: new Date()
    },
    {
      id: 'role-4',
      name: 'Viewer',
      description: 'Read-only access to assigned properties',
      permissions: ['view:properties', 'view:tenants'],
      isSystemRole: false,
      isActive: true,
      userCount: 45,
      createdAt: new Date('2023-02-15'),
      updatedAt: new Date()
    }
  ];

  const getRoleBadge = (role: Role) => {
    if (role.isSystemRole) {
      return <Badge className="bg-red-100 text-red-800">System</Badge>;
    }
    return <Badge className="bg-blue-100 text-blue-800">Custom</Badge>;
  };

  const _getStatusBadge = (isActive: boolean) => {
    return isActive ? 
      <Badge className="bg-green-100 text-green-800">Active</Badge> : 
      <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Roles</h1>
          <p className="text-muted-foreground">
            Manage user roles and their associated permissions across the platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Role
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRoles.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockRoles.filter(r => r.isActive).length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRoles.filter(r => r.isSystemRole).length}</div>
            <p className="text-xs text-muted-foreground">
              Protected roles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Custom Roles</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRoles.filter(r => !r.isSystemRole).length}</div>
            <p className="text-xs text-muted-foreground">
              User-defined roles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRoles.reduce((sum, role) => sum + role.userCount, 0)}</div>
            <p className="text-xs text-muted-foreground">
              Across all roles
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Roles</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search roles..."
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
                <TableHead>Role</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRoles
                .filter(role => role.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((role) => (
                <TableRow key={role.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{role.name}</div>
                      <div className="text-sm text-muted-foreground">{role.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getRoleBadge(role)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.length > 3 ? (
                        <>
                          {role.permissions.slice(0, 3).map((perm, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {perm}
                            </Badge>
                          ))}
                          <Badge variant="outline" className="text-xs">
                            +{role.permissions.length - 3} more
                          </Badge>
                        </>
                      ) : (
                        role.permissions.map((perm, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {perm}
                          </Badge>
                        ))
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{role.userCount}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {_getStatusBadge(role.isActive)}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(role.createdAt)}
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
                        <DropdownMenuItem disabled={role.isSystemRole}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Role
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Users className="mr-2 h-4 w-4" />
                          View Users
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem disabled={role.isSystemRole} className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Role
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
