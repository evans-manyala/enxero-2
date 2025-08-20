"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Search, UserPlus, Pencil, Trash2, User, Phone, Mail, Building2 } from "lucide-react";
import { Input } from '@/components/ui/unified';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { useForm, ControllerRenderProps } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { format } from "date-fns";
import { useVisitorStore } from '@/hooks/stores/unifiedStoreHook';
import { visitorSchema } from '@/lib/validations/visitor';
import { Visitor } from '@/types/business/visitor';

import { DataTable } from "@/components/ui/data-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ITEMS_PER_PAGE = 10;

// Sample visitor data
const sampleVisitors: Visitor[] = [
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

export default function VisitorManagement() {
  const { state, setState } = useVisitorStore();
  const visitors = (state.visitors && state.visitors.length > 0) ? state.visitors : sampleVisitors;
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blacklisted">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [verifyingVisitor, setVerifyingVisitor] = useState<Visitor | null>(null);
  const [verificationCode, setVerificationCode] = useState("");
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);

  const today = new Date();
  const _dailyVisitors = visitors.filter(visitor => 
    visitor.createdAt && new Date(visitor.createdAt).toDateString() === today.toDateString()
  ).length;

  const form = useForm<Visitor>({
    resolver: zodResolver(visitorSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      idNumber: "",
      houseNumber: "",
      numberOfVisitors: 1,
      itemsCarried: "",
      comingFrom: "",
      visitorType: "other",
      status: "expected",
      isPhoneVerified: false,
      isIdVerified: false,
      isBlacklisted: false,
      checkInTime: new Date(),
      checkOutTime: undefined,
      host: "",
      purpose: "",
      comments: "",
      blacklistReason: "",
    },
  });

  const [editingVisitor, setEditingVisitor] = useState<Visitor | null>(null);

  const handleEdit = (visitor: Visitor) => {
    setEditingVisitor(visitor);
    form.reset({
      ...visitor,
      checkInTime: visitor.checkInTime ? new Date(visitor.checkInTime) : new Date(),
      checkOutTime: visitor.checkOutTime ? new Date(visitor.checkOutTime) : undefined,
      createdAt: visitor.createdAt ? new Date(visitor.createdAt) : new Date(),
      updatedAt: visitor.updatedAt ? new Date(visitor.updatedAt) : new Date(),
    });
    setOpen(true);
  };

  // Filter visitors based on search query and status
  const filteredVisitors = visitors.filter(visitor => {
    const matchesSearch = 
      visitor.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      visitor.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      visitor.houseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      visitor.host.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === "all" ||
      (statusFilter === "active" && !visitor.isBlacklisted) ||
      (statusFilter === "blacklisted" && visitor.isBlacklisted);
    
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const _totalPages = Math.ceil(filteredVisitors.length / ITEMS_PER_PAGE);
  const paginatedVisitors = filteredVisitors.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset pagination when search or filter changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const _handleStatusFilterChange = (value: typeof statusFilter) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const addVisitor = (visitor: Visitor) => {
    const newVisitor = {
      ...visitor,
      id: String(visitors.length + 1),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setState({ visitors: [...visitors, newVisitor] });
  };

  const updateVisitor = (id: string, data: Visitor) => {
    const updatedVisitors = visitors.map(visitor => 
      visitor.id === id 
        ? { ...visitor, ...data, updatedAt: new Date() }
        : visitor
    );
    setState({ visitors: updatedVisitors });
  };

  const onSubmit = async (data: Visitor) => {
    try {
      if (editingVisitor) {
        updateVisitor(editingVisitor.id!, data);
        toast({
          title: "Success",
          description: "Visitor has been updated successfully.",
        });
      } else {
        addVisitor(data);
        toast({
          title: "Success",
          description: "Visitor has been registered successfully.",
        });
      }
      setOpen(false);
      setEditingVisitor(null);
      form.reset();
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: editingVisitor 
          ? "Failed to update visitor. Please try again."
          : "Failed to register visitor. Please try again.",
      });
    }
  };

  const handleDialogClose = () => {
    setOpen(false);
    setEditingVisitor(null);
    form.reset();
  };

  const handleAddVisitor = () => {
    setEditingVisitor(null);
    form.reset({
      fullName: "",
      phone: "",
      email: "",
      idNumber: "",
      houseNumber: "",
      numberOfVisitors: 1,
      itemsCarried: "",
      comingFrom: "",
      visitorType: "other",
      status: "expected",
      isPhoneVerified: false,
      isIdVerified: false,
      isBlacklisted: false,
      checkInTime: new Date(),
      checkOutTime: undefined,
      host: "",
      purpose: "",
      comments: "",
      blacklistReason: "",
    });
    setOpen(true);
  };

  const handleBlacklist = async (visitor: Visitor) => {
    try {
      updateVisitor(visitor.id!, {
        ...visitor,
        isBlacklisted: !visitor.isBlacklisted,
      });
      toast({
        title: "Success",
        description: visitor.isBlacklisted
          ? "Visitor has been removed from blacklist."
          : "Visitor has been blacklisted.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update visitor status. Please try again.",
      });
    }
  };

  const handleVerifyPhone = (visitor: Visitor) => {
    setVerifyingVisitor(visitor);
    setVerificationCode("");
    setVerificationDialogOpen(true);
    // TODO: Implement actual SMS sending logic here
  };

  const handleVerificationSubmit = async () => {
    if (!verifyingVisitor) return;

    try {
      // TODO: Implement actual verification logic here
      updateVisitor(verifyingVisitor.id!, {
        ...verifyingVisitor,
        isPhoneVerified: true,
      });
      toast({
        title: "Success",
        description: "Phone number verified successfully.",
      });
      setVerificationDialogOpen(false);
      setVerifyingVisitor(null);
      setVerificationCode("");
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to verify phone number. Please try again.",
      });
    }
  };

  return (
    <div className="py-10">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Visitor Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and monitor visitor access
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{visitors.length}</div>
              <p className="text-xs text-muted-foreground">Total registered visitors</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Visitors</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{_dailyVisitors}</div>
              <p className="text-xs text-muted-foreground">Visitors today</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Blacklisted</CardTitle>
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{visitors.filter(v => v.isBlacklisted).length}</div>
              <p className="text-xs text-muted-foreground">Blacklisted visitors</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{visitors.filter(v => !v.isPhoneVerified || !v.isIdVerified).length}</div>
              <p className="text-xs text-muted-foreground">Visitors needing verification</p>
            </CardContent>
          </Card>
        </div>

        {/* Visitors Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Visitors List</CardTitle>
            <CardDescription className="text-muted-foreground">View and manage all visitors</CardDescription>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
              <div className="relative w-full max-w-full md:max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search visitors..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                />
              </div>
              <Dialog open={open} onOpenChange={(isOpen) => {
                if (isOpen) {
                  handleAddVisitor();
                } else {
                  handleDialogClose();
                }
              }}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-1" />
                    Add Visitor
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingVisitor ? 'Edit Visitor' : 'Register New Visitor'}
                    </DialogTitle>
                    <DialogDescription>
                      {editingVisitor 
                        ? 'Update visitor information below.'
                        : 'Fill in the visitor details below to register a new visitor.'}
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="space-y-4 pb-4">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "fullName"> }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter visitor's full name" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "phone"> }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input 
                                  type="tel" 
                                  placeholder="Enter visitor's phone number" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "email"> }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="Enter visitor's email address" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="idNumber"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "idNumber"> }) => (
                            <FormItem>
                              <FormLabel>ID Number</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter visitor's ID number" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="houseNumber"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "houseNumber"> }) => (
                            <FormItem>
                              <FormLabel>House Number</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter house or unit number" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="numberOfVisitors"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "numberOfVisitors"> }) => (
                            <FormItem>
                              <FormLabel>Number of Visitors</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  min="1" 
                                  placeholder="Enter number of visitors" 
                                  {...field} 
                                  onChange={e => field.onChange(Number(e.target.value))}
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="itemsCarried"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "itemsCarried"> }) => (
                            <FormItem>
                              <FormLabel>Items Carried</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter items being carried" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="comingFrom"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "comingFrom"> }) => (
                            <FormItem>
                              <FormLabel>Coming From</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter place of origin" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="visitorType"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "visitorType"> }) => (
                            <FormItem>
                              <FormLabel>Visitor Type</FormLabel>
                              <FormControl>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                                    <SelectValue placeholder="Select visitor type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="personal_guest">Personal Guest</SelectItem>
                                    <SelectItem value="business_guest">Business Guest</SelectItem>
                                    <SelectItem value="service_provider">Service Provider</SelectItem>
                                    <SelectItem value="delivery">Delivery</SelectItem>
                                    <SelectItem value="contractor">Contractor</SelectItem>
                                    <SelectItem value="interview_candidate">Interview Candidate</SelectItem>
                                    <SelectItem value="family_member">Family Member</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="host"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "host"> }) => (
                            <FormItem>
                              <FormLabel>Host</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter host name" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="purpose"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "purpose"> }) => (
                            <FormItem>
                              <FormLabel>Purpose of Visit</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter purpose of visit" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="comments"
                          render={({ field }: { field: ControllerRenderProps<Visitor, "comments"> }) => (
                            <FormItem>
                              <FormLabel>Comments</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter any additional comments" 
                                  {...field} 
                                  className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <DialogFooter>
                        <div className="flex justify-end gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handleDialogClose}
                          >
                            Cancel
                          </Button>
                          <Button type="submit">
                            {editingVisitor ? 'Update Visitor' : 'Register Visitor'}
                          </Button>
                        </div>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {/* Desktop Table View */}
            <div className="hidden lg:block w-full overflow-auto rounded-md border">
              <div className="min-w-[800px]">
                <DataTable
                  columns={[
                    {
                      key: "visitor",
                      header: "Visitor",
                      cell: (visitor: Visitor) => (
                          <div className="space-y-1">
                            <div className="font-medium">{visitor.fullName}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {visitor.phone}
                            </div>
                          </div>
                      ),
                    },
                    {
                      key: "houseNumber",
                      header: "House",
                      cell: (visitor: Visitor) => visitor.houseNumber,
                    },
                    {
                      key: "status",
                      header: "Status",
                      cell: (visitor: Visitor) => (
                          <Badge
                            variant={
                              visitor.isBlacklisted
                                ? "destructive"
                                : visitor.status === "expected"
                                ? "secondary"
                                : "default"
                            }
                          >
                            {visitor.isBlacklisted ? "Blacklisted" : visitor.status}
                          </Badge>
                      ),
                    },
                    {
                      key: "checkInTime",
                      header: "Check In",
                      cell: (visitor: Visitor) => (
                          <div className="space-y-1">
                            <div>{visitor.checkInTime ? format(new Date(visitor.checkInTime), "MMM d, yyyy") : "N/A"}</div>
                            <div className="text-sm text-muted-foreground">
                              {visitor.checkInTime ? format(new Date(visitor.checkInTime), "h:mm a") : "N/A"}
                            </div>
                          </div>
                      ),
                    },
                    {
                      key: "actions",
                      header: "",
                      cell: (visitor: Visitor) => (
                          <div className="flex items-center gap-2">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleEdit(visitor)}
                                    className="h-8 w-8"
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Edit Visitor</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleBlacklist(visitor)}
                                    className="h-8 w-8"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{visitor.isBlacklisted ? "Remove from Blacklist" : "Add to Blacklist"}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleVerifyPhone(visitor)}
                                    className="h-8 w-8"
                                  >
                                    <Phone className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Verify Phone</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                      ),
                    },
                  ]}
                  data={paginatedVisitors}
                />
              </div>
              <div className="mb-4" />
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-4">
              {paginatedVisitors.map((visitor) => (
                <Card key={visitor.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{visitor.fullName}</h3>
                        <Badge
                          variant={
                            visitor.isBlacklisted
                              ? "destructive"
                              : visitor.status === "expected"
                              ? "secondary"
                              : "default"
                          }
                        >
                          {visitor.isBlacklisted ? "Blacklisted" : visitor.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">{visitor.phone}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">House:</span>
                        <span className="text-sm font-medium">{visitor.houseNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Check In:</span>
                        <span className="text-sm font-medium">
                          {visitor.checkInTime ? format(new Date(visitor.checkInTime), "MMM d, yyyy h:mm a") : "N/A"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Host:</span>
                        <span className="text-sm font-medium">{visitor.host || "N/A"}</span>
                      </div>
                    </div>

                    {/* Action Buttons at Bottom */}
                    <div className="flex items-center justify-end gap-1 pt-3 mt-3 border-t">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleEdit(visitor)}
                        className="h-8 w-8"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleBlacklist(visitor)}
                        className="h-8 w-8"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleVerifyPhone(visitor)}
                        className="h-8 w-8"
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
          <div className="mb-4" />
        </Card>
      </div>

      <Dialog open={verificationDialogOpen} onOpenChange={setVerificationDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Verify Phone Number</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter the verification code sent to {verifyingVisitor?.phone}
            </p>
            <Input
              placeholder="Enter verification code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              className="text-center text-lg tracking-widest"
            />
            <Button 
              className="w-full" 
              onClick={handleVerificationSubmit}
              disabled={!verificationCode}
            >
              Verify
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
