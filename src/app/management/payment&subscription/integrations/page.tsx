"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  Building, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Clock,
  Settings,
  RefreshCw,
  Eye,
  Wifi,
  MessageSquare,
  Mail,
  Smartphone,
  Shield,
  Key,
  Database,
  Activity,
  TrendingUp,
  TrendingDown,
  Zap,
  Globe
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  type: 'bank' | 'mobile_money' | 'sms' | 'email';
  status: 'active' | 'inactive' | 'error' | 'maintenance';
  apiKey: string;
  endpoint: string;
  lastSync: string;
  successRate: number;
  responseTime: number;
  description: string;
  logo?: string;
}

const mockIntegrations: Integration[] = [
  // Banks
  {
    id: '1',
    name: 'Cooperative Bank',
    type: 'bank',
    status: 'active',
    apiKey: 'coop_****_****_****',
    endpoint: 'https://api.coopbank.co.ke/v1',
    lastSync: '2024-06-15 14:30:00',
    successRate: 98.5,
    responseTime: 245,
    description: 'Cooperative Bank of Kenya API integration for direct bank transfers'
  },
  {
    id: '2',
    name: 'KCB Bank',
    type: 'bank',
    status: 'active',
    apiKey: 'kcb_****_****_****',
    endpoint: 'https://api.kcbgroup.com/v2',
    lastSync: '2024-06-15 14:28:00',
    successRate: 97.8,
    responseTime: 320,
    description: 'Kenya Commercial Bank API for payment processing'
  },
  {
    id: '3',
    name: 'Equity Bank',
    type: 'bank',
    status: 'maintenance',
    apiKey: 'equity_****_****_****',
    endpoint: 'https://api.equitybank.co.ke/v1',
    lastSync: '2024-06-15 12:15:00',
    successRate: 95.2,
    responseTime: 410,
    description: 'Equity Bank API integration for banking services'
  },
  {
    id: '4',
    name: 'NCBA Bank',
    type: 'bank',
    status: 'active',
    apiKey: 'ncba_****_****_****',
    endpoint: 'https://api.ncba.co.ke/v1',
    lastSync: '2024-06-15 14:25:00',
    successRate: 99.1,
    responseTime: 180,
    description: 'NCBA Bank API for payment processing'
  },
  {
    id: '5',
    name: 'Absa Bank',
    type: 'bank',
    status: 'error',
    apiKey: 'absa_****_****_****',
    endpoint: 'https://api.absa.co.ke/v1',
    lastSync: '2024-06-15 10:45:00',
    successRate: 89.3,
    responseTime: 650,
    description: 'Absa Bank Kenya API integration'
  },
  // Mobile Money
  {
    id: '6',
    name: 'M-Pesa',
    type: 'mobile_money',
    status: 'active',
    apiKey: 'mpesa_****_****_****',
    endpoint: 'https://api.safaricom.co.ke/mpesa',
    lastSync: '2024-06-15 14:32:00',
    successRate: 99.8,
    responseTime: 120,
    description: 'Safaricom M-Pesa mobile money integration'
  },
  {
    id: '7',
    name: 'Airtel Money',
    type: 'mobile_money',
    status: 'active',
    apiKey: 'airtel_****_****_****',
    endpoint: 'https://api.airtel.co.ke/money',
    lastSync: '2024-06-15 14:29:00',
    successRate: 96.7,
    responseTime: 280,
    description: 'Airtel Money mobile payment integration'
  },
  // SMS
  {
    id: '8',
    name: 'Safaricom SMS',
    type: 'sms',
    status: 'active',
    apiKey: 'sms_saf_****_****',
    endpoint: 'https://api.safaricom.co.ke/sms',
    lastSync: '2024-06-15 14:35:00',
    successRate: 99.2,
    responseTime: 150,
    description: 'Safaricom SMS gateway for notifications'
  },
  {
    id: '9',
    name: 'Airtel SMS',
    type: 'sms',
    status: 'inactive',
    apiKey: 'sms_air_****_****',
    endpoint: 'https://api.airtel.co.ke/sms',
    lastSync: '2024-06-14 18:20:00',
    successRate: 94.8,
    responseTime: 220,
    description: 'Airtel SMS gateway integration'
  },
  // Email
  {
    id: '10',
    name: 'Gmail SMTP',
    type: 'email',
    status: 'active',
    apiKey: 'gmail_****_****_****',
    endpoint: 'smtp.gmail.com:587',
    lastSync: '2024-06-15 14:33:00',
    successRate: 99.9,
    responseTime: 80,
    description: 'Gmail SMTP for email notifications'
  },
  {
    id: '11',
    name: 'SendGrid',
    type: 'email',
    status: 'active',
    apiKey: 'sendgrid_****_****',
    endpoint: 'https://api.sendgrid.com/v3',
    lastSync: '2024-06-15 14:31:00',
    successRate: 99.7,
    responseTime: 95,
    description: 'SendGrid email delivery service'
  }
];

export default function IntegrationsPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(6);

  const totalIntegrations = mockIntegrations.length;
  const activeIntegrations = mockIntegrations.filter(i => i.status === 'active').length;
  const errorIntegrations = mockIntegrations.filter(i => i.status === 'error').length;
  const avgSuccessRate = mockIntegrations.reduce((sum, integration) => sum + integration.successRate, 0) / totalIntegrations;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'inactive': return <XCircle className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      case 'maintenance': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'bank': return <Building className="h-5 w-5" />;
      case 'mobile_money': return <Smartphone className="h-5 w-5" />;
      case 'sms': return <MessageSquare className="h-5 w-5" />;
      case 'email': return <Mail className="h-5 w-5" />;
      default: return <CreditCard className="h-5 w-5" />;
    }
  };

  const getFilteredIntegrations = () => {
    return mockIntegrations
      .filter(integration => {
        const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            integration.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesType = typeFilter === 'all' || integration.type === typeFilter;
        const matchesStatus = statusFilter === 'all' || integration.status === statusFilter;
        
        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        // Sort by status priority: active, maintenance, inactive, error
        const statusPriority = { active: 0, maintenance: 1, inactive: 2, error: 3 };
        return statusPriority[a.status as keyof typeof statusPriority] - statusPriority[b.status as keyof typeof statusPriority];
      });
  };

  const getPaginatedIntegrations = () => {
    const filtered = getFilteredIntegrations();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getFilteredIntegrations().length / itemsPerPage);
  const filteredIntegrationsCount = getFilteredIntegrations().length;

  const renderIntegrationCard = (integration: Integration) => (
    <Card key={integration.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
              {getTypeIcon(integration.type)}
            </div>
            <div>
              <h3 className="font-semibold">{integration.name}</h3>
              <p className="text-sm text-muted-foreground">{integration.description}</p>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-xs text-muted-foreground">API: {integration.apiKey}</span>
                <span className="text-xs text-muted-foreground">Last: {integration.lastSync}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={getStatusColor(integration.status)}>
                {getStatusIcon(integration.status)}
                <span className="ml-1 capitalize">{integration.status}</span>
              </Badge>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Success Rate:</span>
                <span className="font-medium">{integration.successRate}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Response:</span>
                <span className="font-medium">{integration.responseTime}ms</span>
              </div>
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
          <h1 className="text-2xl font-semibold">Payment Integrations</h1>
          <p className="text-sm text-muted-foreground">
            Manage payment gateway integrations, APIs, and communication services
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh All
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Integrations</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalIntegrations}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +2 new this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeIntegrations}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              {((activeIntegrations / totalIntegrations) * 100).toFixed(1)}% operational
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Success Rate</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgSuccessRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +1.2% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Error Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{errorIntegrations}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 text-green-500 mr-1" />
              -1 from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Integration Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bank Integrations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <span>Bank Integrations</span>
            </CardTitle>
            <CardDescription>
              Direct bank API integrations for payment processing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockIntegrations.filter(i => i.type === 'bank').map(integration => (
                <div key={integration.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      integration.status === 'active' ? 'bg-green-500' :
                      integration.status === 'error' ? 'bg-red-500' :
                      integration.status === 'maintenance' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="font-medium">{integration.name}</span>
                  </div>
                  <Badge className={getStatusColor(integration.status)}>
                    {integration.successRate}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mobile Money & Communication */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5" />
              <span>Mobile & Communication</span>
            </CardTitle>
            <CardDescription>
              Mobile money, SMS, and email service integrations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockIntegrations.filter(i => i.type !== 'bank').map(integration => (
                <div key={integration.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      integration.status === 'active' ? 'bg-green-500' :
                      integration.status === 'error' ? 'bg-red-500' :
                      integration.status === 'maintenance' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></div>
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(integration.type)}
                      <span className="font-medium">{integration.name}</span>
                    </div>
                  </div>
                  <Badge className={getStatusColor(integration.status)}>
                    {integration.successRate}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Integration Management */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Integration Management</CardTitle>
              <CardDescription>
                Monitor and manage all payment integrations and APIs
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Total Services</div>
              <div className="text-2xl font-bold">{filteredIntegrationsCount}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search Integrations</Label>
              <div className="relative">
                <Eye className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by name or description..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="type">Type Filter</Label>
              <Select value={typeFilter} onValueChange={(value) => {
                setTypeFilter(value);
                setCurrentPage(1);
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bank">Banks</SelectItem>
                  <SelectItem value="mobile_money">Mobile Money</SelectItem>
                  <SelectItem value="sms">SMS</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status">Status Filter</Label>
              <Select value={statusFilter} onValueChange={(value) => {
                setStatusFilter(value);
                setCurrentPage(1);
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Test All
              </Button>
            </div>
          </div>
          
          <div className="space-y-3">
            {getPaginatedIntegrations().map(renderIntegrationCard)}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredIntegrationsCount)} of {filteredIntegrationsCount} integrations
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
            Common integration management tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Key className="h-6 w-6 mb-2" />
              API Keys
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Database className="h-6 w-6 mb-2" />
              Logs
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="h-6 w-6 mb-2" />
              Security
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Zap className="h-6 w-6 mb-2" />
              Test APIs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
