"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Building, 
  CreditCard, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  Search,
  RefreshCw,
  FileText,
  Settings,
  BarChart3,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface RevenueData {
  month: string;
  revenue: number;
  subscriptions: number;
  newCustomers: number;
  churnRate: number;
}

interface TopCustomer {
  id: string;
  name: string;
  revenue: number;
  plan: string;
  status: 'active' | 'trial' | 'expired';
  growth: number;
}

const mockRevenueData: RevenueData[] = [
  { month: 'Jan 2024', revenue: 125000, subscriptions: 45, newCustomers: 12, churnRate: 2.1 },
  { month: 'Feb 2024', revenue: 138000, subscriptions: 48, newCustomers: 8, churnRate: 1.8 },
  { month: 'Mar 2024', revenue: 152000, subscriptions: 52, newCustomers: 15, churnRate: 2.3 },
  { month: 'Apr 2024', revenue: 145000, subscriptions: 50, newCustomers: 6, churnRate: 3.2 },
  { month: 'May 2024', revenue: 168000, subscriptions: 55, newCustomers: 18, churnRate: 1.5 },
  { month: 'Jun 2024', revenue: 182000, subscriptions: 58, newCustomers: 14, churnRate: 2.0 },
];

const mockTopCustomers: TopCustomer[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    revenue: 45000,
    plan: 'Property Management',
    status: 'active',
    growth: 12.5
  },
  {
    id: '2',
    name: 'Global Industries',
    revenue: 38000,
    plan: 'Worker Management',
    status: 'active',
    growth: 8.2
  },
  {
    id: '3',
    name: 'Digital Dynamics',
    revenue: 32000,
    plan: 'Visitor Management',
    status: 'active',
    growth: 15.7
  },
  {
    id: '4',
    name: 'Innovation Labs',
    revenue: 28000,
    plan: 'Track Patrol',
    status: 'trial',
    growth: 22.1
  },
  {
    id: '5',
    name: 'Startup Ventures',
    revenue: 25000,
    plan: 'Property Management',
    status: 'active',
    growth: 5.3
  },
  {
    id: '6',
    name: 'Metro Properties Ltd',
    revenue: 22000,
    plan: 'Worker Management',
    status: 'active',
    growth: 18.3
  },
  {
    id: '7',
    name: 'Secure Solutions Inc',
    revenue: 20000,
    plan: 'Visitor Management',
    status: 'active',
    growth: 9.8
  },
  {
    id: '8',
    name: 'Urban Management Co',
    revenue: 18500,
    plan: 'Track Patrol',
    status: 'active',
    growth: 14.2
  },
  {
    id: '9',
    name: 'Premier Estates',
    revenue: 17000,
    plan: 'Property Management',
    status: 'trial',
    growth: 25.6
  },
  {
    id: '10',
    name: 'Capital Properties',
    revenue: 15500,
    plan: 'Worker Management',
    status: 'active',
    growth: 7.1
  },
  {
    id: '11',
    name: 'Elite Security Group',
    revenue: 14200,
    plan: 'Visitor Management',
    status: 'active',
    growth: 11.4
  },
  {
    id: '12',
    name: 'Prime Real Estate',
    revenue: 13500,
    plan: 'Track Patrol',
    status: 'active',
    growth: 16.7
  },
  {
    id: '13',
    name: 'Guardian Properties',
    revenue: 12800,
    plan: 'Property Management',
    status: 'active',
    growth: 6.9
  },
  {
    id: '14',
    name: 'Smart Security Ltd',
    revenue: 12000,
    plan: 'Worker Management',
    status: 'trial',
    growth: 28.3
  },
  {
    id: '15',
    name: 'Urban Development Co',
    revenue: 11500,
    plan: 'Visitor Management',
    status: 'active',
    growth: 13.5
  }
];

export default function RevenueDashboardPage() {
  const [timeRange, setTimeRange] = useState<string>('6months');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(8);

  const totalRevenue = mockRevenueData.reduce((sum, data) => sum + data.revenue, 0);
  const avgMonthlyRevenue = totalRevenue / mockRevenueData.length;
  const totalSubscriptions = mockRevenueData[mockRevenueData.length - 1].subscriptions;
  const _totalCustomers = mockTopCustomers.length;
  const avgChurnRate = mockRevenueData.reduce((sum, data) => sum + data.churnRate, 0) / mockRevenueData.length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'trial': return 'bg-blue-100 text-blue-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'trial': return <Clock className="h-4 w-4" />;
      case 'expired': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getFilteredCustomers = () => {
    return mockTopCustomers
      .filter(customer => 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.plan.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => b.revenue - a.revenue); // Sort by revenue descending
  };

  const getPaginatedCustomers = () => {
    const filtered = getFilteredCustomers();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getFilteredCustomers().length / itemsPerPage);
  const filteredCustomersCount = getFilteredCustomers().length;

  const renderCustomerCard = (customer: TopCustomer) => (
    <Card key={customer.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building className="h-8 w-8 text-muted-foreground" />
            <div>
              <h3 className="font-semibold">{customer.name}</h3>
              <p className="text-sm text-muted-foreground">{customer.plan}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(customer.status)}>
                {getStatusIcon(customer.status)}
                <span className="ml-1 capitalize">{customer.status}</span>
              </Badge>
            </div>
            <p className="text-lg font-bold">KSH {customer.revenue.toLocaleString()}</p>
            <div className="flex items-center text-xs">
              {customer.growth > 0 ? (
                <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
              )}
              <span className={customer.growth > 0 ? 'text-green-500' : 'text-red-500'}>
                {Math.abs(customer.growth)}%
              </span>
            </div>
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
          <h1 className="text-2xl font-semibold">Revenue Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Monitor revenue performance, customer growth, and financial metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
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
              +15.2% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Monthly Revenue</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSH {avgMonthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +8.7% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSubscriptions}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +5.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgChurnRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 text-green-500 mr-1" />
              -0.3% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>
              Monthly revenue performance over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRevenueData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium">{data.month}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">KSH {data.revenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">
                      {data.subscriptions} subscriptions
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

                 {/* Revenue Distribution */}
         <Card>
           <CardHeader>
             <CardTitle>Revenue Distribution</CardTitle>
             <CardDescription>
               Revenue breakdown by platform modules
             </CardDescription>
           </CardHeader>
           <CardContent>
             <div className="space-y-4">
               <div className="space-y-2">
                 <div className="flex items-center space-x-2">
                   <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                   <span className="text-sm font-medium">Property Management</span>
                 </div>
                 <div className="ml-5">
                   <div className="font-semibold">KSH 45,000</div>
                   <div className="text-xs text-muted-foreground">35%</div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex items-center space-x-2">
                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                   <span className="text-sm font-medium">Worker Management</span>
                 </div>
                 <div className="ml-5">
                   <div className="font-semibold">KSH 38,000</div>
                   <div className="text-xs text-muted-foreground">30%</div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex items-center space-x-2">
                   <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                   <span className="text-sm font-medium">Visitor Management</span>
                 </div>
                 <div className="ml-5">
                   <div className="font-semibold">KSH 32,000</div>
                   <div className="text-xs text-muted-foreground">25%</div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex items-center space-x-2">
                   <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                   <span className="text-sm font-medium">Track Patrol</span>
                 </div>
                 <div className="ml-5">
                   <div className="font-semibold">KSH 15,000</div>
                   <div className="text-xs text-muted-foreground">10%</div>
                 </div>
               </div>
             </div>
           </CardContent>
         </Card>

        {/* Payment Methods Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>
              Distribution of payments by payment method
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">M-Pesa</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">KSH 123,000</div>
                  <div className="text-xs text-muted-foreground">41.7%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">KCB Bank</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">KSH 64,500</div>
                  <div className="text-xs text-muted-foreground">21.9%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Cooperative Bank</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">KSH 32,000</div>
                  <div className="text-xs text-muted-foreground">10.8%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Equity Bank</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">KSH 22,000</div>
                  <div className="text-xs text-muted-foreground">7.5%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Other Banks</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">KSH 53,500</div>
                  <div className="text-xs text-muted-foreground">18.1%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

             {/* Top Revenue Customers */}
       <Card>
         <CardHeader>
           <div className="flex justify-between items-center">
             <div>
               <CardTitle>All Companies</CardTitle>
               <CardDescription>
                 Complete list of all companies and their revenue performance
               </CardDescription>
             </div>
             <div className="text-right">
               <div className="text-sm text-muted-foreground">Total Companies</div>
               <div className="text-2xl font-bold">{filteredCustomersCount}</div>
             </div>
           </div>
         </CardHeader>
         <CardContent>
                       <div className="mb-4">
              <Label htmlFor="search">Search Companies</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by company name or plan..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // Reset to first page when searching
                  }}
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Companies are automatically sorted by revenue (highest to lowest)
              </p>
            </div>
           
           <div className="space-y-3">
             {getPaginatedCustomers().map(renderCustomerCard)}
           </div>

           {/* Pagination */}
           {totalPages > 1 && (
             <div className="mt-6 flex items-center justify-between">
               <div className="text-sm text-muted-foreground">
                 Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredCustomersCount)} of {filteredCustomersCount} companies
               </div>
               <div className="flex items-center space-x-2">
                 <Button
                   variant="outline"
                   size="sm"
                   onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                   disabled={currentPage === 1}
                 >
                   Previous
                 </Button>
                 <div className="flex items-center space-x-1">
                   {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                     <Button
                       key={page}
                       variant={currentPage === page ? "default" : "outline"}
                       size="sm"
                       onClick={() => setCurrentPage(page)}
                       className="w-8 h-8 p-0"
                     >
                       {page}
                     </Button>
                   ))}
                 </div>
                 <Button
                   variant="outline"
                   size="sm"
                   onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                   disabled={currentPage === totalPages}
                 >
                   Next
                 </Button>
               </div>
             </div>
           )}
         </CardContent>
       </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common revenue management tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Generate Report
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="h-6 w-6 mb-2" />
              Revenue Analytics
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Settings className="h-6 w-6 mb-2" />
              Pricing Settings
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              Growth Metrics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
