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
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  XCircle,
  Clock,
  Search,
  Filter,
  RefreshCw,
  FileText,
  Download,
  Receipt,
  Building,
  BarChart3,
  Send
} from 'lucide-react';

interface Payment {
  id: string;
  companyName: string;
  amount: number;
  status: 'unpaid' | 'overdue' | 'cancelled';
  paymentMethod: string;
  date: string;
  invoiceNumber: string;
  description: string;
  transactionId: string;
}

const mockPayments: Payment[] = [
  // Unpaid Invoices
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    amount: 45000,
    status: 'unpaid',
    paymentMethod: 'KCB Bank',
    date: '2024-06-15',
    invoiceNumber: 'INV-2024-001',
    description: 'Property Management - Monthly Subscription',
    transactionId: 'TXN-2024-001'
  },
  {
    id: '2',
    companyName: 'Global Industries',
    amount: 38000,
    status: 'unpaid',
    paymentMethod: 'M-Pesa',
    date: '2024-06-14',
    invoiceNumber: 'INV-2024-002',
    description: 'Worker Management - Monthly Subscription',
    transactionId: 'TXN-2024-002'
  },
  {
    id: '3',
    companyName: 'Digital Dynamics',
    amount: 32000,
    status: 'unpaid',
    paymentMethod: 'Cooperative Bank',
    date: '2024-06-13',
    invoiceNumber: 'INV-2024-003',
    description: 'Visitor Management - Monthly Subscription',
    transactionId: 'TXN-2024-003'
  },
  {
    id: '4',
    companyName: 'Innovation Labs',
    amount: 28000,
    status: 'unpaid',
    paymentMethod: 'Stanbic Bank',
    date: '2024-06-12',
    invoiceNumber: 'INV-2024-004',
    description: 'Track Patrol - Monthly Subscription',
    transactionId: 'TXN-2024-004'
  },
  {
    id: '5',
    companyName: 'Startup Ventures',
    amount: 25000,
    status: 'unpaid',
    paymentMethod: 'M-Pesa',
    date: '2024-06-11',
    invoiceNumber: 'INV-2024-005',
    description: 'Property Management - Monthly Subscription',
    transactionId: 'TXN-2024-005'
  },
  {
    id: '6',
    companyName: 'Metro Properties Ltd',
    amount: 22000,
    status: 'unpaid',
    paymentMethod: 'Equity Bank',
    date: '2024-06-10',
    invoiceNumber: 'INV-2024-006',
    description: 'Worker Management - Monthly Subscription',
    transactionId: 'TXN-2024-006'
  },
  // Overdue Invoices
  {
    id: '7',
    companyName: 'Secure Solutions Inc',
    amount: 20000,
    status: 'overdue',
    paymentMethod: 'M-Pesa',
    date: '2024-05-20',
    invoiceNumber: 'INV-2024-007',
    description: 'Visitor Management - Monthly Subscription',
    transactionId: 'TXN-2024-007'
  },
  {
    id: '8',
    companyName: 'Urban Management Co',
    amount: 18500,
    status: 'overdue',
    paymentMethod: 'NCBA Bank',
    date: '2024-05-18',
    invoiceNumber: 'INV-2024-008',
    description: 'Track Patrol - Monthly Subscription',
    transactionId: 'TXN-2024-008'
  },
  {
    id: '9',
    companyName: 'Nairobi Properties',
    amount: 35000,
    status: 'overdue',
    paymentMethod: 'M-Pesa',
    date: '2024-05-15',
    invoiceNumber: 'INV-2024-009',
    description: 'Property Management - Monthly Subscription',
    transactionId: 'TXN-2024-009'
  },
  {
    id: '10',
    companyName: 'Mombasa Security Ltd',
    amount: 42000,
    status: 'overdue',
    paymentMethod: 'Absa Bank',
    date: '2024-05-12',
    invoiceNumber: 'INV-2024-010',
    description: 'Worker Management - Monthly Subscription',
    transactionId: 'TXN-2024-010'
  },
  // Cancelled Invoices
  {
    id: '11',
    companyName: 'Kisumu Ventures',
    amount: 28000,
    status: 'cancelled',
    paymentMethod: 'M-Pesa',
    date: '2024-06-05',
    invoiceNumber: 'INV-2024-011',
    description: 'Visitor Management - Monthly Subscription',
    transactionId: 'TXN-2024-011'
  },
  {
    id: '12',
    companyName: 'Eldoret Properties',
    amount: 19500,
    status: 'cancelled',
    paymentMethod: 'KCB Bank',
    date: '2024-06-04',
    invoiceNumber: 'INV-2024-012',
    description: 'Track Patrol - Monthly Subscription',
    transactionId: 'TXN-2024-012'
  },
  {
    id: '13',
    companyName: 'Premier Estates',
    amount: 32000,
    status: 'cancelled',
    paymentMethod: 'Equity Bank',
    date: '2024-06-03',
    invoiceNumber: 'INV-2024-013',
    description: 'Property Management - Monthly Subscription',
    transactionId: 'TXN-2024-013'
  },
  {
    id: '14',
    companyName: 'Capital Properties',
    amount: 28000,
    status: 'cancelled',
    paymentMethod: 'Cooperative Bank',
    date: '2024-06-02',
    invoiceNumber: 'INV-2024-014',
    description: 'Worker Management - Monthly Subscription',
    transactionId: 'TXN-2024-014'
  }
];

export default function PaymentTrackingPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('unpaid');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState<number>(6);

  const totalPayments = mockPayments.length;
  const totalAmount = mockPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const unpaidPayments = mockPayments.filter(p => p.status === 'unpaid').length;
  const overduePayments = mockPayments.filter(p => p.status === 'overdue').length;
  const cancelledPayments = mockPayments.filter(p => p.status === 'cancelled').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unpaid': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'unpaid': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getFilteredPayments = () => {
    return mockPayments
      .filter(payment => {
        const matchesSearch = payment.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesTab = payment.status === activeTab;
        const matchesDate = dateFilter === 'all' || payment.date === dateFilter;
        
        return matchesSearch && matchesTab && matchesDate;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const getPaginatedPayments = () => {
    const filtered = getFilteredPayments();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getFilteredPayments().length / itemsPerPage);
  const filteredPaymentsCount = getFilteredPayments().length;

  const renderPaymentCard = (payment: Payment) => (
    <Card key={payment.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building className="h-8 w-8 text-muted-foreground" />
            <div>
              <h3 className="font-semibold">{payment.companyName}</h3>
              <p className="text-sm text-muted-foreground">{payment.description}</p>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-xs text-muted-foreground">Invoice: {payment.invoiceNumber}</span>
                <span className="text-xs text-muted-foreground">TXN: {payment.transactionId}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={getStatusColor(payment.status)}>
                {getStatusIcon(payment.status)}
                <span className="ml-1 capitalize">{payment.status}</span>
              </Badge>
            </div>
            <p className="text-lg font-bold">KSH {payment.amount.toLocaleString()}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{payment.paymentMethod}</span>
              <span>{new Date(payment.date).toLocaleDateString()}</span>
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
          <h1 className="text-2xl font-semibold">Payment Management</h1>
          <p className="text-sm text-muted-foreground">
            Manage unpaid, overdue, and cancelled invoices
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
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
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPayments}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSH {totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +8.7% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unpaid Invoices</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unpaidPayments}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-yellow-500 mr-1" />
              +2.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Invoices</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overduePayments}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 text-red-500 mr-1" />
              -5.2% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      

      {/* Tabs */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Invoice Management</CardTitle>
              <CardDescription>
                Manage invoices by their current status
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Total Invoices</div>
              <div className="text-2xl font-bold">{filteredPaymentsCount}</div>
            </div>
          </div>
        </CardHeader>
                 <CardContent>
           <Tabs value={activeTab} onValueChange={(value) => {
             setActiveTab(value);
             setCurrentPage(1);
           }}>
             <TabsList className="grid w-full grid-cols-3 mb-6">
               <TabsTrigger value="unpaid" className="flex items-center space-x-2">
                 <Clock className="h-4 w-4" />
                 <span>Unpaid</span>
                 <Badge variant="secondary" className="ml-1">{unpaidPayments}</Badge>
               </TabsTrigger>
               <TabsTrigger value="overdue" className="flex items-center space-x-2">
                 <AlertTriangle className="h-4 w-4" />
                 <span>Overdue</span>
                 <Badge variant="secondary" className="ml-1">{overduePayments}</Badge>
               </TabsTrigger>
               <TabsTrigger value="cancelled" className="flex items-center space-x-2">
                 <XCircle className="h-4 w-4" />
                 <span>Cancelled</span>
                 <Badge variant="secondary" className="ml-1">{cancelledPayments}</Badge>
               </TabsTrigger>
             </TabsList>

             <TabsContent value="unpaid">
               <div className="space-y-6">
                 {/* Filters */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <div>
                     <Label htmlFor="search">Search Invoices</Label>
                     <div className="relative">
                       <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                       <Input
                         id="search"
                         placeholder="Search by company, invoice, or transaction ID..."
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
                     <Label htmlFor="date">Date Filter</Label>
                     <Select value={dateFilter} onValueChange={(value) => {
                       setDateFilter(value);
                       setCurrentPage(1);
                     }}>
                       <SelectTrigger>
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="all">All Dates</SelectItem>
                         <SelectItem value="2024-06-15">June 15, 2024</SelectItem>
                         <SelectItem value="2024-06-14">June 14, 2024</SelectItem>
                         <SelectItem value="2024-06-13">June 13, 2024</SelectItem>
                         <SelectItem value="2024-06-12">June 12, 2024</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                   <div className="flex items-end">
                     <Button variant="outline" className="w-full">
                       <Filter className="h-4 w-4 mr-2" />
                       Clear Filters
                     </Button>
                   </div>
                 </div>

                 <div className="space-y-3">
                   {getPaginatedPayments().map(renderPaymentCard)}
                 </div>

                 {/* Pagination */}
                 {totalPages > 1 && (
                   <div className="mt-6 flex items-center justify-between">
                     <div className="text-sm text-muted-foreground">
                       Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredPaymentsCount)} of {filteredPaymentsCount} invoices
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
               </div>
             </TabsContent>

             <TabsContent value="overdue">
               <div className="space-y-6">
                 {/* Filters */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <div>
                     <Label htmlFor="search">Search Invoices</Label>
                     <div className="relative">
                       <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                       <Input
                         id="search"
                         placeholder="Search by company, invoice, or transaction ID..."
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
                     <Label htmlFor="date">Date Filter</Label>
                     <Select value={dateFilter} onValueChange={(value) => {
                       setDateFilter(value);
                       setCurrentPage(1);
                     }}>
                       <SelectTrigger>
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="all">All Dates</SelectItem>
                         <SelectItem value="2024-06-15">June 15, 2024</SelectItem>
                         <SelectItem value="2024-06-14">June 14, 2024</SelectItem>
                         <SelectItem value="2024-06-13">June 13, 2024</SelectItem>
                         <SelectItem value="2024-06-12">June 12, 2024</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                   <div className="flex items-end">
                     <Button variant="outline" className="w-full">
                       <Filter className="h-4 w-4 mr-2" />
                       Clear Filters
                     </Button>
                   </div>
                 </div>

                 <div className="space-y-3">
                   {getPaginatedPayments().map(renderPaymentCard)}
                 </div>

                 {/* Pagination */}
                 {totalPages > 1 && (
                   <div className="mt-6 flex items-center justify-between">
                     <div className="text-sm text-muted-foreground">
                       Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredPaymentsCount)} of {filteredPaymentsCount} invoices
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
               </div>
             </TabsContent>

             <TabsContent value="cancelled">
               <div className="space-y-6">
                 {/* Filters */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <div>
                     <Label htmlFor="search">Search Invoices</Label>
                     <div className="relative">
                       <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                       <Input
                         id="search"
                         placeholder="Search by company, invoice, or transaction ID..."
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
                     <Label htmlFor="date">Date Filter</Label>
                     <Select value={dateFilter} onValueChange={(value) => {
                       setDateFilter(value);
                       setCurrentPage(1);
                     }}>
                       <SelectTrigger>
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="all">All Dates</SelectItem>
                         <SelectItem value="2024-06-15">June 15, 2024</SelectItem>
                         <SelectItem value="2024-06-14">June 14, 2024</SelectItem>
                         <SelectItem value="2024-06-13">June 13, 2024</SelectItem>
                         <SelectItem value="2024-06-12">June 12, 2024</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                   <div className="flex items-end">
                     <Button variant="outline" className="w-full">
                       <Filter className="h-4 w-4 mr-2" />
                       Clear Filters
                     </Button>
                   </div>
                 </div>

                 <div className="space-y-3">
                   {getPaginatedPayments().map(renderPaymentCard)}
                 </div>

                 {/* Pagination */}
                 {totalPages > 1 && (
                   <div className="mt-6 flex items-center justify-between">
                     <div className="text-sm text-muted-foreground">
                       Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredPaymentsCount)} of {filteredPaymentsCount} invoices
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
               </div>
             </TabsContent>
           </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common invoice management tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Generate Report
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Send className="h-6 w-6 mb-2" />
              Send Reminders
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Download className="h-6 w-6 mb-2" />
              Export Data
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="h-6 w-6 mb-2" />
              Invoice Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
