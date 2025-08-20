"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, 
  Users, 
  Building, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Clock,
  TrendingUp,
  Search,
  Plus,
  Eye,
  Edit,
  RefreshCw,
  FileText,
  Settings
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: 'active' | 'trial' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  users: number;
  monthlyAmount: number;
  features: string[];
  lastPayment: string;
  nextBilling: string;
}

const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    email: 'admin@techcorp.com',
    plan: 'Professional Plan',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    users: 25,
    monthlyAmount: 299.99,
    features: ['Property Management', 'Visitor Management', 'Track Patrol', 'Worker Management'],
    lastPayment: '2024-01-15',
    nextBilling: '2024-02-15'
  },
  {
    id: '2',
    name: 'Global Industries',
    email: 'contact@globalind.com',
    plan: 'Enterprise Plan',
    status: 'active',
    startDate: '2023-12-01',
    endDate: '2024-11-30',
    users: 50,
    monthlyAmount: 499.99,
    features: ['Property Management', 'Visitor Management', 'Track Patrol', 'Worker Management', 'Studio', 'Settings'],
    lastPayment: '2024-01-20',
    nextBilling: '2024-02-20'
  },
  {
    id: '3',
    name: 'Startup Ventures',
    email: 'hello@startupventures.com',
    plan: 'Basic Plan',
    status: 'trial',
    startDate: '2024-01-10',
    endDate: '2024-02-10',
    users: 5,
    monthlyAmount: 99.99,
    features: ['Property Management', 'Visitor Management'],
    lastPayment: 'N/A',
    nextBilling: '2024-02-10'
  },
  {
    id: '4',
    name: 'Digital Dynamics',
    email: 'info@digitaldynamics.com',
    plan: 'Standard Plan',
    status: 'active',
    startDate: '2023-11-15',
    endDate: '2024-11-14',
    users: 15,
    monthlyAmount: 199.99,
    features: ['Property Management', 'Visitor Management', 'Track Patrol'],
    lastPayment: '2024-01-18',
    nextBilling: '2024-02-18'
  },
  {
    id: '5',
    name: 'Innovation Labs',
    email: 'admin@innovationlabs.com',
    plan: 'Professional Plan',
    status: 'expired',
    startDate: '2023-10-01',
    endDate: '2024-01-01',
    users: 30,
    monthlyAmount: 299.99,
    features: ['Property Management', 'Visitor Management', 'Track Patrol', 'Worker Management'],
    lastPayment: '2024-01-01',
    nextBilling: 'Expired'
  }
];

export default function CompanySubscriptionsPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'trial': return 'bg-blue-100 text-blue-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'trial': return <Clock className="h-4 w-4" />;
      case 'expired': return <AlertTriangle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getFilteredCompanies = (status: string) => {
    return mockCompanies.filter(company => {
      const matchesStatus = status === 'all' || company.status === status;
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.plan.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatusFilter = statusFilter === 'all' || company.status === statusFilter;
      
      return matchesStatus && matchesSearch && matchesStatusFilter;
    });
  };

  const totalRevenue = mockCompanies
    .filter(company => company.status === 'active')
    .reduce((sum, company) => sum + company.monthlyAmount, 0);

  const activeSubscriptions = mockCompanies.filter(company => company.status === 'active').length;
  const trialSubscriptions = mockCompanies.filter(company => company.status === 'trial').length;
  const totalUsers = mockCompanies.reduce((sum, company) => sum + company.users, 0);

  const renderCompanyCard = (company: Company) => (
    <Card key={company.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <Building className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-lg font-semibold">{company.name}</h3>
                <Badge className={getStatusColor(company.status)}>
                  {getStatusIcon(company.status)}
                  <span className="ml-1 capitalize">{company.status}</span>
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{company.email}</p>
              <p className="text-sm font-medium text-primary mb-3">{company.plan}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Users</p>
                  <p className="text-sm font-medium">{company.users} active</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Monthly Amount</p>
                  <p className="text-sm font-medium">KSH {company.monthlyAmount}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-2">Features</p>
                <div className="flex flex-wrap gap-1">
                  {company.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-muted-foreground">Last Payment</p>
                  <p className="font-medium">{company.lastPayment === 'N/A' ? 'N/A' : new Date(company.lastPayment).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Next Billing</p>
                  <p className="font-medium">{company.nextBilling === 'Expired' ? 'Expired' : new Date(company.nextBilling).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Company Subscriptions</h1>
          <p className="text-sm text-muted-foreground">
            Manage company subscriptions, plans, and billing
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Company
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSH {totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground">
              {mockCompanies.length} total companies
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trial Subscriptions</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trialSubscriptions}</div>
            <p className="text-xs text-muted-foreground">
              Potential conversions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Company Subscriptions Management */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription Management</CardTitle>
          <CardDescription>
            View and manage all company subscriptions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and Filter Bar */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Companies</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by company name, email, or plan..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <Label htmlFor="statusFilter">Filter by Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all" className="flex items-center gap-2">
                All
                <Badge variant="secondary" className="ml-1">
                  {mockCompanies.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="active" className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Active
                <Badge variant="secondary" className="ml-1 bg-green-100 text-green-800">
                  {mockCompanies.filter(c => c.status === 'active').length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="trial" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Trial
                <Badge variant="secondary" className="ml-1 bg-blue-100 text-blue-800">
                  {mockCompanies.filter(c => c.status === 'trial').length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="expired" className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Expired
                <Badge variant="secondary" className="ml-1 bg-red-100 text-red-800">
                  {mockCompanies.filter(c => c.status === 'expired').length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            {/* Tab Content */}
            <TabsContent value="all" className="mt-6">
              <div className="space-y-4">
                {getFilteredCompanies('all').map(renderCompanyCard)}
              </div>
            </TabsContent>

            <TabsContent value="active" className="mt-6">
              <div className="space-y-4">
                {getFilteredCompanies('active').map(renderCompanyCard)}
              </div>
            </TabsContent>

            <TabsContent value="trial" className="mt-6">
              <div className="space-y-4">
                {getFilteredCompanies('trial').map(renderCompanyCard)}
              </div>
            </TabsContent>

            <TabsContent value="expired" className="mt-6">
              <div className="space-y-4">
                {getFilteredCompanies('expired').map(renderCompanyCard)}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Subscription Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common subscription management tasks
          </CardDescription>
        </CardHeader>
                 <CardContent>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <Button variant="outline" className="h-20 flex-col">
               <FileText className="h-6 w-6 mb-2" />
               Generate Reports
             </Button>
             <Button variant="outline" className="h-20 flex-col">
               <Settings className="h-6 w-6 mb-2" />
               Manage Plans
             </Button>
             <Button variant="outline" className="h-20 flex-col">
               <TrendingUp className="h-6 w-6 mb-2" />
               Analytics
             </Button>
           </div>
         </CardContent>
      </Card>
    </div>
  );
}
