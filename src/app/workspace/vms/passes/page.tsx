'use client';

import { useState } from 'react';
import { useForm, ControllerRenderProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { passSchema } from '@/lib/validations/vms';
import { Pass } from '@/types/business/visitor';
import { QRCodeSVG } from 'qrcode.react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/unified/Input';
import { Button } from '@/components/ui/unified/Button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Ban, Search, Filter, Ticket, Clock, BarChart3, Pencil } from 'lucide-react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified/Card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { DataTable } from '@/components/ui/data-table';

const ITEMS_PER_PAGE = 10;

type PassStatus = 'active' | 'expired' | 'revoked';

export default function PassManagement() {
  const { state, setState: _setState } = useVisitorStore();
  const { visitors } = state;
  
  // Sample visitors data to ensure passes have linked visitor names
  const sampleVisitors = [
    {
      id: "1",
      fullName: "John Smith",
      phone: "+1 (555) 123-4567",
      email: "john.smith@email.com",
      idNumber: "ID123456",
      houseNumber: "A101",
      numberOfVisitors: 2,
      itemsCarried: "Laptop bag",
      comingFrom: "Downtown",
      visitorType: "personal_guest",
      status: "checked-in",
      isPhoneVerified: true,
      isIdVerified: true,
      isBlacklisted: false,
      checkInTime: new Date("2024-01-15T09:30:00"),
      checkOutTime: undefined,
      host: "Sarah Johnson",
      purpose: "Meeting",
      comments: "Regular visitor",
      blacklistReason: "",
      createdAt: new Date("2024-01-15T09:30:00"),
      updatedAt: new Date("2024-01-15T09:30:00"),
    },
    {
      id: "2",
      fullName: "Emily Davis",
      phone: "+1 (555) 234-5678",
      email: "emily.davis@email.com",
      idNumber: "ID789012",
      houseNumber: "B205",
      numberOfVisitors: 1,
      itemsCarried: "Handbag",
      comingFrom: "Suburbs",
      visitorType: "business_guest",
      status: "expected",
      isPhoneVerified: false,
      isIdVerified: true,
      isBlacklisted: false,
      checkInTime: new Date(),
      checkOutTime: undefined,
      host: "Mike Wilson",
      purpose: "Business meeting",
      comments: "First time visitor",
      blacklistReason: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "3",
      fullName: "David Rodriguez",
      phone: "+1 (555) 345-6789",
      email: "david.rodriguez@email.com",
      idNumber: "ID345678",
      houseNumber: "C301",
      numberOfVisitors: 3,
      itemsCarried: "Toolbox",
      comingFrom: "Industrial area",
      visitorType: "service_provider",
      status: "checked-in",
      isPhoneVerified: true,
      isIdVerified: true,
      isBlacklisted: false,
      checkInTime: new Date("2024-01-15T08:00:00"),
      checkOutTime: new Date("2024-01-15T16:00:00"),
      host: "Lisa Chen",
      purpose: "Maintenance work",
      comments: "Authorized contractor",
      blacklistReason: "",
      createdAt: new Date("2024-01-15T08:00:00"),
      updatedAt: new Date("2024-01-15T16:00:00"),
    },
    {
      id: "4",
      fullName: "Maria Garcia",
      phone: "+1 (555) 456-7890",
      email: "maria.garcia@email.com",
      idNumber: "ID901234",
      houseNumber: "D401",
      numberOfVisitors: 1,
      itemsCarried: "Delivery package",
      comingFrom: "Warehouse",
      visitorType: "delivery",
      status: "checked-out",
      isPhoneVerified: false,
      isIdVerified: false,
      isBlacklisted: false,
      checkInTime: new Date("2024-01-15T10:15:00"),
      checkOutTime: new Date("2024-01-15T10:45:00"),
      host: "Robert Brown",
      purpose: "Package delivery",
      comments: "Express delivery",
      blacklistReason: "",
      createdAt: new Date("2024-01-15T10:15:00"),
      updatedAt: new Date("2024-01-15T10:45:00"),
    },
    {
      id: "5",
      fullName: "James Wilson",
      phone: "+1 (555) 567-8901",
      email: "james.wilson@email.com",
      idNumber: "ID567890",
      houseNumber: "E505",
      numberOfVisitors: 1,
      itemsCarried: "Briefcase",
      comingFrom: "Financial district",
      visitorType: "business_guest",
      status: "checked-in",
      isPhoneVerified: true,
      isIdVerified: true,
      isBlacklisted: true,
      checkInTime: new Date("2024-01-15T11:00:00"),
      checkOutTime: undefined,
      host: "Jennifer Lee",
      purpose: "Financial consultation",
      comments: "Blacklisted - previous violations",
      blacklistReason: "Unauthorized access attempt",
      createdAt: new Date("2024-01-15T11:00:00"),
      updatedAt: new Date("2024-01-15T11:00:00"),
    },
  ];
  
  // Use sample visitors if store is empty
  const availableVisitors = (visitors && visitors.length > 0) ? visitors : sampleVisitors;
  
  // Sample passes data since the store doesn't have passes
  const samplePasses: Pass[] = [
    {
      id: "1",
      visitorId: "1",
      type: "visitor",
      validFrom: new Date("2024-01-15T09:00:00"),
      validUntil: new Date("2024-01-16T09:00:00"),
      status: "active",
      qrCode: "QR123456",
      createdAt: new Date("2024-01-15T09:00:00"),
      updatedAt: new Date("2024-01-15T09:00:00"),
    },
    {
      id: "2",
      visitorId: "2",
      type: "contractor",
      validFrom: new Date("2024-01-15T08:00:00"),
      validUntil: new Date("2024-01-15T18:00:00"),
      status: "active",
      qrCode: "QR789012",
      createdAt: new Date("2024-01-15T08:00:00"),
      updatedAt: new Date("2024-01-15T08:00:00"),
    },
    {
      id: "3",
      visitorId: "3",
      type: "delivery",
      validFrom: new Date("2024-01-15T10:00:00"),
      validUntil: new Date("2024-01-15T11:00:00"),
      status: "expired",
      qrCode: "QR345678",
      createdAt: new Date("2024-01-15T10:00:00"),
      updatedAt: new Date("2024-01-15T11:00:00"),
    },
    {
      id: "4",
      visitorId: "4",
      type: "service",
      validFrom: new Date("2024-01-15T07:00:00"),
      validUntil: new Date("2024-01-15T17:00:00"),
      status: "revoked",
      qrCode: "QR901234",
      createdAt: new Date("2024-01-15T07:00:00"),
      updatedAt: new Date("2024-01-15T17:00:00"),
    },
    {
      id: "5",
      visitorId: "5",
      type: "visitor",
      validFrom: new Date("2024-01-15T12:00:00"),
      validUntil: new Date("2024-01-16T12:00:00"),
      status: "active",
      qrCode: "QR567890",
      createdAt: new Date("2024-01-15T12:00:00"),
      updatedAt: new Date("2024-01-15T12:00:00"),
    },
  ];

  const [passes, setPasses] = useState<Pass[]>(samplePasses);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [_selectedPass, _setSelectedPass] = useState<Pass | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PassStatus>("all");
  const [_currentPage, _setCurrentPage] = useState(1);
  const [editingPass, setEditingPass] = useState<Pass | null>(null);

  // Calculate stats locally
  const stats = {
    totalPasses: passes.length,
    activePasses: passes.filter(p => p.status === 'active').length,
    expiredPasses: passes.filter(p => p.status === 'expired').length,
    revokedPasses: passes.filter(p => p.status === 'revoked').length,
  };
  const today = new Date();
  const expiringPasses = passes.filter(pass => {
    const validUntil = new Date(pass.validUntil);
    const daysUntilExpiry = Math.ceil((validUntil.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  });

  const form = useForm<Pass>({
    resolver: zodResolver(passSchema),
    defaultValues: {
      visitorId: '',
      type: 'visitor',
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000), // Default 24 hours
      status: 'active',
    },
  });

  // Filter passes based on search query and status
  const filteredPasses = passes.filter(pass => {
    const visitor = availableVisitors.find(v => v.id === pass.visitorId);
    const matchesSearch = visitor
      ? visitor.fullName.toLowerCase().includes(searchQuery.toLowerCase())
      : false;
    
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === pass.status);
    
    return matchesSearch && matchesStatus;
  });

  const addPass = (pass: Pass) => {
    const newPass = {
      ...pass,
      id: String(passes.length + 1),
      qrCode: `QR${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setPasses([...passes, newPass]);
    return newPass;
  };

  const updatePass = (id: string, data: Partial<Pass>) => {
    const updatedPasses = passes.map(pass => 
      pass.id === id 
        ? { ...pass, ...data, updatedAt: new Date() }
        : pass
    );
    setPasses(updatedPasses);
  };

  const onSubmit = async (data: Pass) => {
    try {
      if (editingPass) {
        // Edit mode
        updatePass(editingPass.id!, data);
        toast({
          title: 'Success',
          description: 'Pass has been updated successfully.',
        });
        setEditDialogOpen(false);
      } else {
        // Create mode
        addPass(data);
      toast({
        title: 'Success',
        description: 'Pass has been created successfully.',
      });
        setCreateDialogOpen(false);
      }
      form.reset();
      setEditingPass(null);
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: `Failed to ${editingPass ? 'update' : 'create'} pass. Please try again.`,
      });
    }
  };

  const handleRevoke = async (pass: Pass) => {
    try {
      // Toggle between revoked and active status
      const newStatus = pass.status === 'revoked' ? 'active' : 'revoked';
      updatePass(pass.id!, {
        status: newStatus,
      });
      toast({
        title: 'Success',
        description: `Pass has been ${newStatus === 'revoked' ? 'revoked' : 'activated'} successfully.`,
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update pass status.',
      });
    }
  };

  const handleEdit = (pass: Pass) => {
    setEditingPass(pass);
    form.reset(pass);
    setEditDialogOpen(true);
  };

  const _showQRCode = (pass: Pass) => {
    _setSelectedPass(pass);
    setQrDialogOpen(true);
  };

  const getPassStatusBadge = (status: PassStatus) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Active</Badge>;
      case 'expired':
        return <Badge variant="secondary">Expired</Badge>;
      case 'revoked':
        return <Badge variant="destructive">Revoked</Badge>;
    }
  };

  const getPassQRData = (pass: Pass) => {
    const visitor = availableVisitors.find(v => v.id === pass.visitorId);
    return JSON.stringify({
      id: pass.id,
      type: pass.type,
      visitorId: pass.visitorId,
      visitorName: visitor?.fullName,
      validFrom: pass.validFrom,
      validUntil: pass.validUntil,
      status: pass.status,
    });
  };

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Pass Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and track all visitor passes in your system
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
           <Card className="cursor-pointer hover:bg-muted/50 transition-colors shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Passes
              </CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activePasses}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <Clock className="mr-1 h-3 w-3 text-yellow-500" />
                <span>{expiringPasses.length} expiring soon</span>
              </div>
            </CardContent>
          </Card>

           <Card className="cursor-pointer hover:bg-muted/50 transition-colors shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Expired Passes
              </CardTitle>
              <Ban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.expiredPasses}</div>
              <div className="text-xs text-muted-foreground">
                {format(today, 'EEEE, MMMM d, yyyy')}
              </div>
            </CardContent>
          </Card>

           <Card className="cursor-pointer hover:bg-muted/50 transition-colors shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pass Analytics
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPasses}</div>
              <div className="text-xs text-muted-foreground">
                Total passes issued
              </div>
            </CardContent>
          </Card>
        </div>

                 <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Passes</CardTitle>
            <CardDescription>List of all visitor passes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-6">
              <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-2">
                <div className="relative w-full max-w-full md:max-w-sm">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search passes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                     className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                  />
                </div>
                <Select value={statusFilter} onValueChange={(value: 'all' | PassStatus) => setStatusFilter(value)}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Passes</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="revoked">Revoked</SelectItem>
                  </SelectContent>
                </Select>
              </div>
                             <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full md:w-auto">
                    <Ticket className="h-4 w-4 mr-1" />
                    Create Pass
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Create New Pass</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="visitorId"
                          render={({ field }: { field: ControllerRenderProps<Pass, "visitorId"> }) => (
                            <FormItem>
                              <FormLabel>Visitor</FormLabel>
                              <FormControl>
                                <Select
                                  value={field.value}
                                  onValueChange={field.onChange}
                                >
                                   <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                                    <SelectValue placeholder="Select a visitor" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {visitors.map(visitor => (
                                      <SelectItem key={visitor.id} value={visitor.id!}>
                                        {visitor.fullName}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="type"
                          render={({ field }: { field: ControllerRenderProps<Pass, "type"> }) => (
                            <FormItem>
                              <FormLabel>Pass Type</FormLabel>
                              <FormControl>
                                <Select
                                  value={field.value}
                                  onValueChange={field.onChange}
                                >
                                   <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                                    <SelectValue placeholder="Select pass type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="visitor">Visitor</SelectItem>
                                    <SelectItem value="contractor">Contractor</SelectItem>
                                    <SelectItem value="delivery">Delivery</SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="validFrom"
                          render={({ field }: { field: ControllerRenderProps<Pass, "validFrom"> }) => (
                            <FormItem>
                              <FormLabel>Valid From</FormLabel>
                              <FormControl>
                                <Input
                                  type="datetime-local"
                                   placeholder="Select start date and time"
                                   className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                  {...field}
                                  value={field.value ? format(field.value, "yyyy-MM-dd'T'HH:mm") : ''}
                                  onChange={(e) => field.onChange(new Date(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="validUntil"
                          render={({ field }: { field: ControllerRenderProps<Pass, "validUntil"> }) => (
                            <FormItem>
                              <FormLabel>Valid Until</FormLabel>
                              <FormControl>
                                <Input
                                  type="datetime-local"
                                   placeholder="Select end date and time"
                                   className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                  {...field}
                                  value={field.value ? format(field.value, "yyyy-MM-dd'T'HH:mm") : ''}
                                  onChange={(e) => field.onChange(new Date(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                           onClick={() => {
                             setCreateDialogOpen(false);
                             form.reset();
                           }}
                        >
                          Cancel
                        </Button>
                        <Button type="submit">
                          Create Pass
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
            {/* Mobile Cards View */}
            <div className="grid gap-4 md:hidden">
              {filteredPasses.map((pass) => {
                 const visitor = availableVisitors.find(v => v.id === pass.visitorId);
                return (
                   <Card key={pass.id} className="p-4 shadow-lg">
                    <div className="space-y-3">
                      {/* Header with visitor name and status */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{visitor?.fullName || 'Unknown Visitor'}</h3>
                          <p className="text-sm text-muted-foreground capitalize">{pass.type} Pass</p>
                        </div>
                        {getPassStatusBadge(pass.status)}
                      </div>
                      
                      {/* Pass Details */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Valid From:</span>
                          <span className="text-sm">{format(pass.validFrom, 'PPp')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Valid Until:</span>
                          <span className="text-sm">{format(pass.validUntil, 'PPp')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Pass ID:</span>
                          <span className="text-sm font-mono">{pass.id}</span>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-2 border-t">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(pass)}
                          className="flex-1"
                        >
                          <Pencil className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRevoke(pass)}
                          className="flex-1"
                        >
                          <Ban className="h-4 w-4 mr-1" />
                          {pass.status === 'revoked' ? 'Activate' : 'Revoke'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block">
              <DataTable
                columns={[
                  {
                    key: "visitor",
                    header: "Visitor",
                    cell: (pass: Pass) => {
                      const visitor = availableVisitors.find(v => v.id === pass.visitorId);
                      return visitor?.fullName;
                    },
                  },
                  {
                    key: "type",
                    header: "Type",
                    cell: (pass: Pass) => <span className="capitalize">{pass.type}</span>,
                  },
                  {
                    key: "validFrom",
                    header: "Valid From",
                    cell: (pass: Pass) => format(pass.validFrom, 'PPp'),
                  },
                  {
                    key: "validUntil",
                    header: "Valid Until",
                    cell: (pass: Pass) => format(pass.validUntil, 'PPp'),
                  },
                  {
                    key: "status",
                    header: "Status",
                    cell: (pass: Pass) => getPassStatusBadge(pass.status),
                  },
                  {
                    key: "actions",
                    header: "",
                    cell: (pass: Pass) => (
                      <div className="flex items-center gap-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEdit(pass)}
                                className="h-8 w-8"
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Edit Pass</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRevoke(pass)}
                                className="h-8 w-8"
                              >
                                <Ban className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{pass.status === 'revoked' ? 'Activate Pass' : 'Revoke Pass'}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    ),
                  },
                ]}
                data={filteredPasses}
                pageSize={ITEMS_PER_PAGE}
              />
            </div>
            <div className="mb-4" />
          </CardContent>
        </Card>

         {/* Edit Pass Dialog */}
         <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
           <DialogContent className="sm:max-w-[425px]">
             <DialogHeader>
               <DialogTitle>Edit Pass</DialogTitle>
             </DialogHeader>
             <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                 <div className="space-y-4">
                   <FormField
                     control={form.control}
                     name="visitorId"
                     render={({ field }: { field: ControllerRenderProps<Pass, "visitorId"> }) => (
                       <FormItem>
                         <FormLabel>Visitor</FormLabel>
                         <FormControl>
                           <Select
                             value={field.value}
                             onValueChange={field.onChange}
                           >
                             <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                               <SelectValue placeholder="Select a visitor" />
                             </SelectTrigger>
                             <SelectContent>
                               {visitors.map(visitor => (
                                 <SelectItem key={visitor.id} value={visitor.id!}>
                                   {visitor.fullName}
                                 </SelectItem>
                               ))}
                             </SelectContent>
                           </Select>
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
                   <FormField
                     control={form.control}
                     name="type"
                     render={({ field }: { field: ControllerRenderProps<Pass, "type"> }) => (
                       <FormItem>
                         <FormLabel>Pass Type</FormLabel>
                         <FormControl>
                           <Select
                             value={field.value}
                             onValueChange={field.onChange}
                           >
                             <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                               <SelectValue placeholder="Select pass type" />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="visitor">Visitor</SelectItem>
                               <SelectItem value="contractor">Contractor</SelectItem>
                               <SelectItem value="delivery">Delivery</SelectItem>
                             </SelectContent>
                           </Select>
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
                   <FormField
                     control={form.control}
                     name="validFrom"
                     render={({ field }: { field: ControllerRenderProps<Pass, "validFrom"> }) => (
                       <FormItem>
                         <FormLabel>Valid From</FormLabel>
                         <FormControl>
                           <Input
                             type="datetime-local"
                             placeholder="Select start date and time"
                             className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                             {...field}
                             value={field.value ? format(field.value, "yyyy-MM-dd'T'HH:mm") : ''}
                             onChange={(e) => field.onChange(new Date(e.target.value))}
                           />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
                   <FormField
                     control={form.control}
                     name="validUntil"
                     render={({ field }: { field: ControllerRenderProps<Pass, "validUntil"> }) => (
                       <FormItem>
                         <FormLabel>Valid Until</FormLabel>
                         <FormControl>
                           <Input
                             type="datetime-local"
                             placeholder="Select end date and time"
                             className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                             {...field}
                             value={field.value ? format(field.value, "yyyy-MM-dd'T'HH:mm") : ''}
                             onChange={(e) => field.onChange(new Date(e.target.value))}
                           />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
                 </div>
                 <div className="flex justify-end gap-2">
                   <Button
                     type="button"
                     variant="outline"
                     onClick={() => {
                       setEditDialogOpen(false);
                       form.reset();
                       setEditingPass(null);
                     }}
                   >
                     Cancel
                   </Button>
                   <Button type="submit">
                     Update Pass
                   </Button>
                 </div>
               </form>
             </Form>
           </DialogContent>
         </Dialog>

        <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Pass QR Code</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-4 p-4">
              {_selectedPass && (
                <>
                  <QRCodeSVG
                    value={getPassQRData(_selectedPass)}
                    size={200}
                    level="H"
                    includeMargin
                  />
                  <div className="text-center text-sm text-muted-foreground">
                    <p>Scan this QR code to verify pass details</p>
                    <p className="font-medium">
                      {visitors.find(v => v.id === _selectedPass.visitorId)?.fullName}
                    </p>
                  </div>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
} 