'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Users, 
  Building2, 
  Download, 
  Upload,
  UserPlus,
  CheckCircle,
  Shield,
  Search
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { CompanyUsersList } from '@/components/user-management/CompanyUsersList';
import { CompanyUser } from '@/types/business/company';
import { UserRole } from '@/types/core/enums';

export default function CompanyUsersPage() {
  const _router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  
  // Check if user can access user management
  if (!hasPermission('manage:users')) {
    return <AccessDenied message="You do not have permission to access company users management" />;
  }

  const mockCompanyUsers: CompanyUser[] = [
    {
      id: 'user-1',
      companyId: 'company-1',
      userId: 'user-1',
      email: 'john.doe@acme.com',
      firstName: 'John',
      lastName: 'Doe',
      role: UserRole.ADMIN,
      permissions: ['manage:users', 'manage:properties', 'view:reports'],
      status: 'active',
      isAdmin: true,
      isEmployee: true,
      phone: '+1-555-0001',
      department: 'Management',
      position: 'Property Manager',
      hireDate: new Date('2023-01-15'),
      lastActive: new Date(),
      lastLoginAt: new Date(),
      companyName: 'Acme Corporation',
      subscriptionFeatures: ['property_management', 'tenant_management', 'reports'],
      featureAccess: { property_management: true, tenant_management: true, reports: true },
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date()
    },
    {
      id: 'user-2',
      companyId: 'company-1',
      userId: 'user-2',
      email: 'jane.smith@acme.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: UserRole.MANAGER,
      permissions: ['manage:properties', 'view:reports'],
      status: 'active',
      isAdmin: false,
      isEmployee: true,
      phone: '+1-555-0002',
      department: 'Operations',
      position: 'Operations Manager',
      hireDate: new Date('2023-02-01'),
      lastActive: new Date(),
      lastLoginAt: new Date(),
      companyName: 'Acme Corporation',
      subscriptionFeatures: ['property_management', 'tenant_management', 'reports'],
      featureAccess: { property_management: true, tenant_management: true, reports: true },
      createdAt: new Date('2023-02-01'),
      updatedAt: new Date()
    },
    {
      id: 'user-3',
      companyId: 'company-2',
      userId: 'user-3',
      email: 'sarah.johnson@skyline.com',
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: UserRole.ADMIN,
      permissions: ['manage:users', 'manage:properties', 'view:reports'],
      status: 'active',
      isAdmin: true,
      isEmployee: true,
      phone: '+1-555-0003',
      department: 'Management',
      position: 'Senior Property Manager',
      hireDate: new Date('2023-03-20'),
      lastActive: new Date(),
      lastLoginAt: new Date(),
      companyName: 'Skyline Properties',
      subscriptionFeatures: ['property_management', 'tenant_management', 'reports'],
      featureAccess: { property_management: true, tenant_management: true, reports: true },
      createdAt: new Date('2023-03-20'),
      updatedAt: new Date()
    }
  ];

  const _getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'suspended':
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>;
      case 'cancelled':
        return <Badge className="bg-gray-100 text-gray-800">Cancelled</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  const _getRoleBadge = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        return <Badge className="bg-red-100 text-red-800">Admin</Badge>;
      case UserRole.MANAGER:
        return <Badge className="bg-blue-100 text-blue-800">Manager</Badge>;
      case UserRole.USER:
        return <Badge className="bg-green-100 text-green-800">User</Badge>;
      case UserRole.GUEST:
        return <Badge className="bg-gray-100 text-gray-800">Guest</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{role}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Company Users</h1>
          <p className="text-muted-foreground">
            Manage company users and their access permissions across the platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCompanyUsers.length}</div>
            <p className="text-xs text-muted-foreground">
              +5 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCompanyUsers.filter(u => u.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCompanyUsers.filter(u => u.role === UserRole.ADMIN).length}</div>
            <p className="text-xs text-muted-foreground">
              Administrative users
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(mockCompanyUsers.map(u => u.companyId)).size}</div>
            <p className="text-xs text-muted-foreground">
              With active users
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Company Users</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-[300px]"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <CompanyUsersList users={mockCompanyUsers} />
        </CardContent>
      </Card>
    </div>
  );
}
