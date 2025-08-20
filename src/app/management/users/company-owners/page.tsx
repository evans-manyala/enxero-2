'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { CompanyOwner } from '@/types/business/company';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Upload,
  CheckCircle,
  TrendingUp
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { CompanyOwnersList } from '@/components/user-management/CompanyOwnersList';

export default function CompanyOwnersPage() {
  const _router = useRouter();
  const { user } = useAuth();
  const { hasPermission } = usePermissions({
    userId: user?.id || 'user-1',
    companyId: user?.organizationId || 'company-1'
  });
  const [_searchQuery, _setSearchQuery] = useState('');
  const [_statusFilter, _setStatusFilter] = useState('all');
  const [_subscriptionFilter, _setSubscriptionFilter] = useState('all');
  
  // Check if user can access user management
  if (!hasPermission('manage:users')) {
    return <AccessDenied message="You do not have permission to access company owners management" />;
  }

  // Mock data for company owners
  const mockCompanyOwners: CompanyOwner[] = [
    {
      id: 'owner-1',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@acme.com',
      phone: '+1-555-0101',
      companyId: 'company-1',
      companyName: 'Acme Corporation',
      role: 'owner',
      status: 'active',
      subscriptionTier: 'premium',
      subscriptionStatus: 'active',
      billingCycle: 'monthly',
      nextBillingDate: new Date('2024-02-15'),
      totalUsers: 25,
      totalProperties: 15,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-15'),
      lastActive: new Date(),
      avatarUrl: undefined
    },
    {
      id: 'owner-2',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@skyline.com',
      phone: '+1-555-0202',
      companyId: 'company-2',
      companyName: 'Skyline Properties',
      role: 'owner',
      status: 'active',
      subscriptionTier: 'enterprise',
      subscriptionStatus: 'active',
      billingCycle: 'yearly',
      nextBillingDate: new Date('2024-12-31'),
      totalUsers: 50,
      totalProperties: 30,
      createdAt: new Date('2023-03-20'),
      updatedAt: new Date('2024-01-20'),
      lastActive: new Date(),
      avatarUrl: undefined
    },
    {
      id: 'owner-3',
      firstName: 'Mike',
      lastName: 'Wilson',
      email: 'mike.wilson@greenvalley.com',
      phone: '+1-555-0303',
      companyId: 'company-3',
      companyName: 'Green Valley Estates',
      role: 'owner',
      status: 'pending',
      subscriptionTier: 'basic',
      subscriptionStatus: 'active',
      billingCycle: 'monthly',
      nextBillingDate: new Date('2024-02-01'),
      totalUsers: 8,
      totalProperties: 5,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
      lastActive: new Date(),
      avatarUrl: undefined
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

  const _getSubscriptionBadge = (tier: string) => {
    switch (tier) {
      case 'basic':
        return <Badge className="bg-blue-100 text-blue-800">Basic</Badge>;
      case 'premium':
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>;
      case 'enterprise':
        return <Badge className="bg-orange-100 text-orange-800">Enterprise</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{tier}</Badge>;
    }
  };

     return (
     <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Company Owners</h1>
          <p className="text-sm text-muted-foreground">
            Manage company owners and their associated companies across the platform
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
         </div>
      </div>

                    {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Owners</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockCompanyOwners.filter(o => o.status === 'active').length}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.2%</span> from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">KSH 3,675,000</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+15.3%</span> from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Annual Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">KSH 44,100,000</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+22.1%</span> from last year
              </p>
            </CardContent>
          </Card>
        </div>

                    {/* Main Content */}
        <CompanyOwnersList owners={mockCompanyOwners} />
    </div>
  );
}
