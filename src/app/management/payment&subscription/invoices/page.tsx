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
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Download,
  Send,
  Search,
  Eye,
  RefreshCw,
  TrendingUp,
  FileText,
  CreditCard,
  Building
} from 'lucide-react';

interface Invoice {
  id: string;
  companyName: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'cancelled';
  dueDate: string;
  issueDate: string;
  invoiceNumber: string;
  plan: string;
}

interface Payment {
  id: string;
  companyName: string;
  amount: number;
  method: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  transactionId: string;
}

const mockInvoices: Invoice[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    amount: 299.99,
    status: 'paid',
    dueDate: '2024-01-15',
    issueDate: '2024-01-01',
    invoiceNumber: 'INV-2024-001',
    plan: 'Professional Plan'
  },
  {
    id: '2',
    companyName: 'Global Industries',
    amount: 499.99,
    status: 'pending',
    dueDate: '2024-01-20',
    issueDate: '2024-01-05',
    invoiceNumber: 'INV-2024-002',
    plan: 'Enterprise Plan'
  },
  {
    id: '3',
    companyName: 'Startup Ventures',
    amount: 99.99,
    status: 'overdue',
    dueDate: '2024-01-10',
    issueDate: '2023-12-25',
    invoiceNumber: 'INV-2024-003',
    plan: 'Basic Plan'
  },
  {
    id: '4',
    companyName: 'Digital Dynamics',
    amount: 199.99,
    status: 'paid',
    dueDate: '2024-01-18',
    issueDate: '2024-01-03',
    invoiceNumber: 'INV-2024-004',
    plan: 'Standard Plan'
  },
  {
    id: '5',
    companyName: 'Innovation Labs',
    amount: 399.99,
    status: 'pending',
    dueDate: '2024-01-25',
    issueDate: '2024-01-08',
    invoiceNumber: 'INV-2024-005',
    plan: 'Professional Plan'
  },
  {
    id: '6',
    companyName: 'CloudTech Systems',
    amount: 599.99,
    status: 'paid',
    dueDate: '2024-01-22',
    issueDate: '2024-01-10',
    invoiceNumber: 'INV-2024-006',
    plan: 'Enterprise Plan'
  },
  {
    id: '7',
    companyName: 'DataFlow Analytics',
    amount: 349.99,
    status: 'paid',
    dueDate: '2024-01-28',
    issueDate: '2024-01-12',
    invoiceNumber: 'INV-2024-007',
    plan: 'Professional Plan'
  },
  {
    id: '8',
    companyName: 'SecureNet Solutions',
    amount: 449.99,
    status: 'paid',
    dueDate: '2024-01-30',
    issueDate: '2024-01-15',
    invoiceNumber: 'INV-2024-008',
    plan: 'Professional Plan'
  },
  {
    id: '9',
    companyName: 'MobileFirst Apps',
    amount: 149.99,
    status: 'paid',
    dueDate: '2024-02-05',
    issueDate: '2024-01-18',
    invoiceNumber: 'INV-2024-009',
    plan: 'Standard Plan'
  },
  {
    id: '10',
    companyName: 'AI Innovations Ltd',
    amount: 799.99,
    status: 'paid',
    dueDate: '2024-02-10',
    issueDate: '2024-01-20',
    invoiceNumber: 'INV-2024-010',
    plan: 'Enterprise Plan'
  },
  {
    id: '11',
    companyName: 'GreenTech Energy',
    amount: 299.99,
    status: 'paid',
    dueDate: '2024-02-12',
    issueDate: '2024-01-22',
    invoiceNumber: 'INV-2024-011',
    plan: 'Professional Plan'
  },
  {
    id: '12',
    companyName: 'FinTech Solutions',
    amount: 649.99,
    status: 'paid',
    dueDate: '2024-02-15',
    issueDate: '2024-01-25',
    invoiceNumber: 'INV-2024-012',
    plan: 'Enterprise Plan'
  },
  {
    id: '13',
    companyName: 'HealthTech Pro',
    amount: 399.99,
    status: 'paid',
    dueDate: '2024-02-18',
    issueDate: '2024-01-28',
    invoiceNumber: 'INV-2024-013',
    plan: 'Professional Plan'
  },
  {
    id: '14',
    companyName: 'EduTech Academy',
    amount: 199.99,
    status: 'paid',
    dueDate: '2024-02-20',
    issueDate: '2024-01-30',
    invoiceNumber: 'INV-2024-014',
    plan: 'Standard Plan'
  },
  {
    id: '15',
    companyName: 'LogiTech Supply',
    amount: 549.99,
    status: 'paid',
    dueDate: '2024-02-25',
    issueDate: '2024-02-02',
    invoiceNumber: 'INV-2024-015',
    plan: 'Professional Plan'
  }
];

const _mockPayments: Payment[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    amount: 299.99,
    method: 'Credit Card',
    status: 'completed',
    date: '2024-01-15',
    transactionId: 'TXN-001'
  },
  {
    id: '2',
    companyName: 'Digital Dynamics',
    amount: 199.99,
    method: 'Bank Transfer',
    status: 'completed',
    date: '2024-01-18',
    transactionId: 'TXN-002'
  },
  {
    id: '3',
    companyName: 'Global Industries',
    amount: 499.99,
    method: 'Credit Card',
    status: 'pending',
    date: '2024-01-20',
    transactionId: 'TXN-003'
  }
];

export default function InvoicesPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(10);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  // Filter to only show paid invoices
  const getFilteredPaidInvoices = () => {
    return mockInvoices.filter(invoice => {
      // Only show paid invoices
      if (invoice.status !== 'paid') return false;
      
      const matchesSearch = invoice.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Date filtering
      const invoiceDate = new Date(invoice.issueDate);
      const today = new Date();
      const thirtyDaysAgo = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
      const sevenDaysAgo = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));
      
      let matchesDate = true;
      switch (dateFilter) {
        case 'today':
          matchesDate = invoiceDate.toDateString() === today.toDateString();
          break;
        case 'week':
          matchesDate = invoiceDate >= sevenDaysAgo;
          break;
        case 'month':
          matchesDate = invoiceDate >= thirtyDaysAgo;
          break;
        case 'all':
        default:
          matchesDate = true;
          break;
      }
      
      return matchesSearch && matchesDate;
    });
  };

  // Get paginated invoices
  const getPaginatedInvoices = () => {
    const filteredInvoices = getFilteredPaidInvoices();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredInvoices.slice(startIndex, endIndex);
  };

  // Calculate pagination info
  const filteredInvoices = getFilteredPaidInvoices();
  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredInvoices.length);

  // Reset to first page when search or filter changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleDateFilterChange = (value: string) => {
    setDateFilter(value);
    setCurrentPage(1);
  };

  const paidInvoices = mockInvoices.filter(invoice => invoice.status === 'paid');
  const totalRevenue = paidInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);

  const renderInvoiceCard = (invoice: Invoice) => (
    <Card key={invoice.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <Building className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-medium">{invoice.companyName}</h3>
              <p className="text-sm text-muted-foreground">
                {invoice.invoiceNumber} • {invoice.plan}
              </p>
              <p className="text-xs text-muted-foreground">
                Issued: {new Date(invoice.issueDate).toLocaleDateString()} • 
                Due: {new Date(invoice.dueDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="font-semibold">KSH {invoice.amount}</div>
              <Badge className={getStatusColor(invoice.status)}>
                {getStatusIcon(invoice.status)}
                <span className="ml-1 capitalize">{invoice.status}</span>
              </Badge>
            </div>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Send className="h-4 w-4" />
              </Button>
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
          <h1 className="text-2xl font-semibold">Paid Invoices</h1>
          <p className="text-sm text-muted-foreground">
            View and manage all paid invoices across companies
          </p>
        </div>
                 <div className="flex gap-2">
           <Button variant="outline" size="sm">
             <RefreshCw className="h-4 w-4 mr-2" />
             Refresh
           </Button>
         </div>
      </div>

                           {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KSH {totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{paidInvoices.length}</div>
              <p className="text-xs text-muted-foreground">
                Successfully paid invoices
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payment Methods</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
                         <CardContent>
               <div className="space-y-2">
                 <div className="flex items-center justify-between">
                   <span className="text-sm text-muted-foreground">Bank Transfer</span>
                   <span className="text-sm font-medium">70%</span>
                 </div>
                 <div className="flex items-center justify-between">
                   <span className="text-sm text-muted-foreground">Mobile Money</span>
                   <span className="text-sm font-medium">30%</span>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>

      {/* Paid Invoices List */}
      <Card>
        <CardHeader>
          <CardTitle>Paid Invoices</CardTitle>
          <CardDescription>
            View all successfully paid invoices
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and Filter Bar */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Paid Invoices</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                 <Input
                   id="search"
                   placeholder="Search by company name or invoice number..."
                   value={searchTerm}
                   onChange={(e) => handleSearchChange(e.target.value)}
                   className="pl-10"
                 />
              </div>
            </div>
            <div className="sm:w-48">
              <Label htmlFor="dateFilter">Filter by Date</Label>
                             <Select value={dateFilter} onValueChange={handleDateFilterChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">Last 7 Days</SelectItem>
                  <SelectItem value="month">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

                     {/* Paid Invoices List */}
           <div className="space-y-4">
             {getPaginatedInvoices().map(renderInvoiceCard)}
             {getPaginatedInvoices().length === 0 && (
               <div className="text-center py-8">
                 <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                 <p className="text-muted-foreground">No paid invoices found</p>
               </div>
             )}
           </div>

           {/* Pagination */}
           {filteredInvoices.length > 0 && (
             <div className="mt-6 flex items-center justify-between">
               <div className="text-sm text-muted-foreground">
                 Showing {startItem} to {endItem} of {filteredInvoices.length} paid invoices
               </div>
               <div className="flex items-center space-x-2">
                 <Button
                   variant="outline"
                   size="sm"
                   onClick={() => setCurrentPage(currentPage - 1)}
                   disabled={currentPage === 1}
                 >
                   Previous
                 </Button>
                 <div className="flex items-center space-x-1">
                   {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
                   onClick={() => setCurrentPage(currentPage + 1)}
                   disabled={currentPage === totalPages}
                 >
                   Next
                 </Button>
               </div>
             </div>
           )}
        </CardContent>
      </Card>

      {/* Quick Actions for Paid Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Actions for managing paid invoices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Download className="h-6 w-6 mb-2" />
              Export Paid Invoices
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Generate Receipts
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              Revenue Reports
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
