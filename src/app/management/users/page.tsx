'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context-unified';
import { usePermissions } from '@/hooks/use-rbac/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Upload,
  TrendingUp,
  Building2
} from 'lucide-react';
import { AccessDenied } from '@/components/ui/access-denied';
import { CompanyList } from '@/components/user-management/CompanyList';
import { Company } from '@/types/business/company';
import { SubscriptionTier } from '@/types/core/enums';

export default function UsersManagementPage() {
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
    return <AccessDenied message="You do not have permission to access user management" />;
  }

  // Mock data for demonstration
  const mockCompanies: Company[] = [
    {
      id: 'company-1',
      name: 'Acme Corporation',
      legalName: 'Acme Corporation Ltd',
      description: 'Leading property management company',
      email: 'contact@acme.com',
      phone: '+1-555-0123',
      address: {
        street: '123 Business Ave',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        postalCode: '10001'
      },
      status: 'active',
      subscriptionTier: SubscriptionTier.PREMIUM,
      subscriptionStatus: 'active',
      billingCycle: 'monthly',
      nextBillingDate: new Date('2024-02-15'),
      totalUsers: 25,
      totalProperties: 15,
      totalTenants: 150,
      lastActive: new Date(),
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date()
    },
    {
      id: 'company-2',
      name: 'Skyline Properties',
      legalName: 'Skyline Properties Inc',
      description: 'Commercial real estate management',
      email: 'info@skyline.com',
      phone: '+1-555-0456',
      address: {
        street: '456 Corporate Blvd',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        postalCode: '90210'
      },
      status: 'active',
      subscriptionTier: SubscriptionTier.ENTERPRISE,
      subscriptionStatus: 'active',
      billingCycle: 'yearly',
      nextBillingDate: new Date('2024-12-31'),
      totalUsers: 50,
      totalProperties: 30,
      totalTenants: 300,
      lastActive: new Date(),
      createdAt: new Date('2023-03-20'),
      updatedAt: new Date()
    },
    {
      id: 'company-3',
      name: 'Green Valley Estates',
      legalName: 'Green Valley Estates LLC',
      description: 'Residential property management',
      email: 'hello@greenvalley.com',
      phone: '+1-555-0789',
      address: {
        street: '789 Residential Rd',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        postalCode: '73301'
      },
      status: 'pending',
      subscriptionTier: SubscriptionTier.BASIC,
      subscriptionStatus: 'active',
      billingCycle: 'monthly',
      nextBillingDate: new Date('2024-02-01'),
      totalUsers: 8,
      totalProperties: 5,
      totalTenants: 45,
      lastActive: new Date(),
      createdAt: new Date('2024-01-10'),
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

  const _getSubscriptionBadge = (tier: SubscriptionTier) => {
    switch (tier) {
      case SubscriptionTier.BASIC:
        return <Badge className="bg-blue-100 text-blue-800">Basic</Badge>;
      case SubscriptionTier.PREMIUM:
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>;
      case SubscriptionTier.ENTERPRISE:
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
           <h1 className="text-2xl font-semibold tracking-tight">Company Details</h1>
           <p className="text-sm text-muted-foreground">
             Manage companies and their information across the platform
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
       <div className="grid gap-4 md:grid-cols-2">
         <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
             <Building2 className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-3xl font-bold">{mockCompanies.length}</div>
             <p className="text-xs text-muted-foreground">
               +2 from last month
             </p>
           </CardContent>
         </Card>
         <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
             <TrendingUp className="h-4 w-4 text-muted-foreground" />
           </CardHeader>
           <CardContent>
             <div className="text-3xl font-bold">{mockCompanies.filter(c => c.subscriptionStatus === 'active').length}</div>
             <p className="text-xs text-muted-foreground">
               +1 from last month
             </p>
           </CardContent>
         </Card>
       </div>

             {/* Main Content */}
       <CompanyList companies={mockCompanies} />
    </div>
  );
}
