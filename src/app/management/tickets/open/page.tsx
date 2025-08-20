"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/ui/data-table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,

  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Ticket,
  AlertCircle,
  Clock,
  User,

  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Reply,

  Calendar,
  Tag,
  Phone,
  Mail,

  Download,
  Share2,
  ArrowLeft,
  Zap,
  AlertTriangle,
} from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

// Ticket type definition
interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  lastResponse?: Date;
  responseTime?: number; // in hours
  attachments?: string[];
  tags: string[];
}

// Sample data - only open tickets
const sampleOpenTickets: Ticket[] = [
  {
    id: 'TICK-001',
    title: 'Login Issue - Cannot access dashboard',
    description: 'User reports being unable to log into the system despite correct credentials. Error message appears after entering password.',
    status: 'open',
    priority: 'high',
    category: 'Authentication',
    clientName: 'John Smith',
    clientEmail: 'john.smith@acme.com',
    clientPhone: '+1-555-0101',
    createdAt: new Date('2024-01-15T10:30:00'),
    updatedAt: new Date('2024-01-15T14:45:00'),
    tags: ['login', 'dashboard', 'urgent'],
  },
  {
    id: 'TICK-003',
    title: 'Request for Additional User Licenses',
    description: 'Need to add 5 more user licenses to our account. Please provide pricing and activation instructions.',
    status: 'open',
    priority: 'low',
    category: 'Billing',
    clientName: 'Mike Davis',
    clientEmail: 'mike.davis@construction.com',
    createdAt: new Date('2024-01-15T16:00:00'),
    updatedAt: new Date('2024-01-15T16:00:00'),
    tags: ['billing', 'licenses'],
  },
  {
    id: 'TICK-006',
    title: 'API Integration Error - 500 Status Code',
    description: 'Getting 500 error when trying to sync data with external API. This is blocking our daily operations.',
    status: 'open',
    priority: 'urgent',
    category: 'Integration',
    clientName: 'Emma Wilson',
    clientEmail: 'emma.wilson@tech.com',
    createdAt: new Date('2024-01-15T18:30:00'),
    updatedAt: new Date('2024-01-15T18:30:00'),
    tags: ['api', 'integration', 'urgent'],
  },
  {
    id: 'TICK-007',
    title: 'Report Generation Failing',
    description: 'Monthly reports are not generating properly. Users are getting timeout errors when trying to export data.',
    status: 'open',
    priority: 'medium',
    category: 'Performance',
    clientName: 'Alex Chen',
    clientEmail: 'alex.chen@finance.com',
    createdAt: new Date('2024-01-15T12:15:00'),
    updatedAt: new Date('2024-01-15T12:15:00'),
    tags: ['reports', 'performance'],
  },
  {
    id: 'TICK-008',
    title: 'Mobile App Push Notifications Not Working',
    description: 'Push notifications are not being received on iOS devices. Android devices work fine. iOS version 17.2.',
    status: 'open',
    priority: 'high',
    category: 'Mobile',
    clientName: 'Sarah Johnson',
    clientEmail: 'sarah.johnson@realestate.com',
    createdAt: new Date('2024-01-15T09:45:00'),
    updatedAt: new Date('2024-01-15T09:45:00'),
    tags: ['mobile', 'ios', 'notifications'],
  },
];

export default function OpenTicketsPage() {
  const [tickets, _setTickets] = useState<Ticket[]>(sampleOpenTickets);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'priority' | 'createdAt' | 'responseTime'>('priority');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [_assignDialogOpen, setAssignDialogOpen] = useState(false);

  // Calculate statistics
  const stats = {
    total: tickets.length,
    urgent: tickets.filter(t => t.priority === 'urgent').length,
    high: tickets.filter(t => t.priority === 'high').length,
    medium: tickets.filter(t => t.priority === 'medium').length,
    low: tickets.filter(t => t.priority === 'low').length,
    avgResponseTime: tickets.reduce((acc, t) => acc + (t.responseTime || 0), 0) / tickets.length,
  };

  // Priority order for sorting
  const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };

  // Filter and sort tickets
  const filteredTickets = tickets
    .filter(ticket => {
      const matchesSearch = 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.clientEmail.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
      const matchesCategory = categoryFilter === 'all' || ticket.category === categoryFilter;
      
      return matchesSearch && matchesPriority && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'createdAt':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'responseTime':
          return (b.responseTime || 0) - (a.responseTime || 0);
        default:
          return 0;
      }
    });

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get priority icon
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  // DataTable columns
  const columns = [
    {
      key: 'priority',
      header: 'Priority',
      cell: (ticket: Ticket) => (
        <div className="flex items-center gap-2">
          <span className="text-lg">{getPriorityIcon(ticket.priority)}</span>
          <Badge className={getPriorityColor(ticket.priority)}>
            {ticket.priority}
          </Badge>
        </div>
      ),
    },
    {
      key: 'id',
      header: 'Ticket ID',
      cell: (ticket: Ticket) => (
        <div className="font-mono text-sm font-medium">{ticket.id}</div>
      ),
    },
    {
      key: 'title',
      header: 'Title',
      cell: (ticket: Ticket) => (
        <div className="max-w-[300px]">
          <div className="font-medium truncate">{ticket.title}</div>
          <div className="text-xs text-muted-foreground truncate">
            {ticket.description.substring(0, 60)}...
          </div>
        </div>
      ),
    },
    {
      key: 'client',
      header: 'Client',
      cell: (ticket: Ticket) => (
        <div>
          <div className="font-medium">{ticket.clientName}</div>
          <div className="text-xs text-muted-foreground">{ticket.clientEmail}</div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (ticket: Ticket) => (
        <div className="text-sm">{ticket.category}</div>
      ),
    },
    {
      key: 'created',
      header: 'Created',
      cell: (ticket: Ticket) => (
        <div className="text-sm">
          {format(ticket.createdAt, 'MMM d, yyyy')}
          <div className="text-xs text-muted-foreground">
            {format(ticket.createdAt, 'HH:mm')}
          </div>
        </div>
      ),
    },
    {
      key: 'response',
      header: 'Response Time',
      cell: (ticket: Ticket) => (
        <div className="text-sm">
          {ticket.responseTime ? (
            <span className={ticket.responseTime > 24 ? 'text-red-600' : 'text-green-600'}>
              {ticket.responseTime}h
            </span>
          ) : (
            <span className="text-muted-foreground">-</span>
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      cell: (ticket: Ticket) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedTicket(ticket);
              setViewDialogOpen(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedTicket(ticket);
              setAssignDialogOpen(true);
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/management/tickets">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to All Tickets
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Open Tickets</h1>
              <p className="text-muted-foreground">
                Tickets requiring immediate attention
              </p>
            </div>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Ticket
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Open</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">
                Require attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
              <p className="text-xs text-muted-foreground">
                Critical issues
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <Zap className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.high}</div>
              <p className="text-xs text-muted-foreground">
                Important issues
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medium Priority</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.medium}</div>
              <p className="text-xs text-muted-foreground">
                Normal priority
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Priority</CardTitle>
              <Ticket className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.low}</div>
              <p className="text-xs text-muted-foreground">
                Minor issues
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative w-full max-w-full md:max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search open tickets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Authentication">Authentication</SelectItem>
                    <SelectItem value="Performance">Performance</SelectItem>
                    <SelectItem value="Billing">Billing</SelectItem>
                    <SelectItem value="Integration">Integration</SelectItem>
                    <SelectItem value="Mobile">Mobile</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(value: 'priority' | 'createdAt' | 'responseTime') => setSortBy(value)}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority">Priority</SelectItem>
                    <SelectItem value="createdAt">Created Date</SelectItem>
                    <SelectItem value="responseTime">Response Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Open Tickets Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Open Tickets ({filteredTickets.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={filteredTickets}
              columns={columns}
              className="w-full"
            />
          </CardContent>
        </Card>
      </div>

      {/* View Ticket Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Ticket className="h-5 w-5" />
              Ticket Details
            </DialogTitle>
            <DialogDescription>
              View complete ticket information and history
            </DialogDescription>
          </DialogHeader>
          
          {selectedTicket && (
            <div className="space-y-6">
              {/* Ticket Header */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedTicket.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedTicket.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(selectedTicket.status)}>
                      {selectedTicket.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={getPriorityColor(selectedTicket.priority)}>
                      {selectedTicket.priority}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Client Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedTicket.clientName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedTicket.clientEmail}</span>
                      </div>
                      {selectedTicket.clientPhone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedTicket.clientPhone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Ticket Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span>Category: {selectedTicket.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Created: {format(selectedTicket.createdAt, 'PPP')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Updated: {format(selectedTicket.updatedAt, 'PPP')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{selectedTicket.description}</p>
                </div>
              </div>

              {/* Tags */}
              {selectedTicket.tags.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTicket.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4 border-t">
                <Button>
                  <Reply className="h-4 w-4 mr-2" />
                  Reply
                </Button>
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Assign
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
} 