"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Search, Pencil, Users, DollarSign, Trash2, UserPlus } from "lucide-react";
import { Input } from '@/components/ui/unified';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { useForm, ControllerRenderProps } from "react-hook-form";
import { DataTable } from "@/components/ui/data-table";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTenantStore } from '@/hooks/stores/unifiedStoreHook';
import { Tenant } from '@/types/business/tenant';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// Form validation schema
const tenantFormSchema = z.object({
  propertyId: z.string().min(1, "Property ID is required"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  blockId: z.string().min(1, "Block is required"),
  unitId: z.string().min(1, "Unit is required"),
  status: z.enum(["active", "pending", "inactive", "suspended"]),
  type: z.enum(["Individual", "Corporate", "Student"]),
  idNumber: z.string().min(1, "ID number is required"),
});

type TenantFormData = z.infer<typeof tenantFormSchema>;

// Sample block and unit data
const blocks = [
  { id: "block-a", name: "Block A", units: ["A101", "A102", "A103", "A104"] },
  { id: "block-b", name: "Block B", units: ["B201", "B202", "B203", "B204", "B205"] },
  { id: "block-c", name: "Block C", units: ["C301", "C302", "C303"] },
  { id: "block-d", name: "Block D", units: ["D401", "D402", "D403"] },
  { id: "block-e", name: "Block E", units: ["E501", "E502", "E503", "E504", "E505"] },
  { id: "block-f", name: "Block F", units: ["F601", "F602"] },
  { id: "block-g", name: "Block G", units: ["G701", "G702"] },
  { id: "block-h", name: "Block H", units: ["H801", "H802"] },
];

// Sample tenant data
const sampleTenants: Tenant[] = [
  {
    id: "1",
    propertyId: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    unitId: "A101",
    status: "active",
    type: "Individual",
    leaseStart: new Date("2024-01-15"),
    leaseEnd: new Date("2024-12-31"),
    rent: 1200,
    idNumber: "ID123456",
    deposit: 2400,
    paymentMethod: "Bank Transfer",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "2",
    propertyId: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 (555) 234-5678",
    unitId: "B205",
    status: "active",
    type: "Individual",
    leaseStart: new Date("2024-02-01"),
    leaseEnd: new Date("2024-11-30"),
    rent: 1350,
    idNumber: "ID789012",
    deposit: 2700,
    paymentMethod: "Cash",
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "3",
    propertyId: "1",
    name: "TechCorp Solutions",
    email: "leasing@techcorp.com",
    phone: "+1 (555) 345-6789",
    unitId: "C301",
    status: "active",
    type: "Corporate",
    leaseStart: new Date("2024-01-01"),
    leaseEnd: new Date("2024-12-31"),
    rent: 2500,
    idNumber: "CORP001",
    deposit: 5000,
    paymentMethod: "Bank Transfer",
    createdAt: new Date("2023-12-15"),
    updatedAt: new Date("2023-12-15"),
  },
  {
    id: "4",
    propertyId: "1",
    name: "Mike Wilson",
    email: "mike.wilson@email.com",
    phone: "+1 (555) 456-7890",
    unitId: "D401",
    status: "pending",
    type: "Individual",
    leaseStart: new Date("2024-03-01"),
    leaseEnd: new Date("2025-02-28"),
    rent: 1100,
    idNumber: "ID345678",
    deposit: 2200,
    paymentMethod: "Mobile Money",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-15"),
  },
  {
    id: "5",
    propertyId: "1",
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+1 (555) 567-8901",
    unitId: "E505",
    status: "active",
    type: "Student",
    leaseStart: new Date("2024-01-20"),
    leaseEnd: new Date("2024-08-31"),
    rent: 950,
    idNumber: "ID901234",
    deposit: 1900,
    paymentMethod: "Check",
    createdAt: new Date("2024-01-18"),
    updatedAt: new Date("2024-01-18"),
  },
  {
    id: "6",
    propertyId: "1",
    name: "Global Enterprises",
    email: "hr@globalent.com",
    phone: "+1 (555) 678-9012",
    unitId: "F601",
    status: "active",
    type: "Corporate",
    leaseStart: new Date("2024-01-01"),
    leaseEnd: new Date("2024-12-31"),
    rent: 3000,
    idNumber: "CORP002",
    deposit: 6000,
    paymentMethod: "Bank Transfer",
    createdAt: new Date("2023-12-20"),
    updatedAt: new Date("2023-12-20"),
  },
  {
    id: "7",
    propertyId: "1",
    name: "Lisa Chen",
    email: "lisa.chen@email.com",
    phone: "+1 (555) 789-0123",
    unitId: "G701",
    status: "inactive",
    type: "Individual",
    leaseStart: new Date("2023-06-01"),
    leaseEnd: new Date("2024-05-31"),
    rent: 1250,
    idNumber: "ID567890",
    deposit: 2500,
    paymentMethod: "Bank Transfer",
    createdAt: new Date("2023-05-25"),
    updatedAt: new Date("2024-05-31"),
  },
  {
    id: "8",
    propertyId: "1",
    name: "David Rodriguez",
    email: "david.rodriguez@email.com",
    phone: "+1 (555) 890-1234",
    unitId: "H801",
    status: "suspended",
    type: "Individual",
    leaseStart: new Date("2024-01-01"),
    leaseEnd: new Date("2024-12-31"),
    rent: 1400,
    idNumber: "ID234567",
    deposit: 2800,
    paymentMethod: "Cash",
    createdAt: new Date("2023-12-28"),
    updatedAt: new Date("2024-02-15"),
  },
];

export default function TenantManagement() {
  const { state, setState } = useTenantStore();
  const tenants = (state.tenants && state.tenants.length > 0) ? state.tenants as Tenant[] : sampleTenants; // Use sample data if no tenants exist
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, _setStatusFilter] = useState<"all" | "active" | "pending" | "past due" | "terminated">("all");
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  const [availableUnits, setAvailableUnits] = useState<string[]>([]);

  // --- Form setup ---
  // Fix form to use the form data type with validation
  const form = useForm<TenantFormData>({
    resolver: zodResolver(tenantFormSchema),
    defaultValues: {
      propertyId: "1",
      name: "",
      email: "",
      phone: "",
      blockId: "",
      unitId: "",
      status: "pending",
      type: "Individual",
      idNumber: "",
    },
  });

  // Filter tenants based on search query and status
  const filteredTenants = tenants.filter((tenant) => {
    const matchesSearch =
      tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tenant.unitId && tenant.unitId.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus =
      statusFilter === "all" || tenant.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // --- onSubmit ---
  // Fix onSubmit to convert form data to canonical Tenant type
  const onSubmit = async (data: TenantFormData) => {
    try {
      // Convert form data to canonical Tenant type with defaults for removed fields
      const tenantData: Omit<Tenant, "id" | "createdAt" | "updatedAt"> = {
        propertyId: data.propertyId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        unitId: data.unitId, // This will be the selected unit from the block
        status: data.status,
        type: data.type,
        leaseStart: new Date(), // Default to current date
        leaseEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // Default to 1 year from now
        rent: 0, // Default rent
        idNumber: data.idNumber,
        deposit: 0, // Default deposit
        paymentMethod: "Cash" as const, // Default payment method
      };

      if (editingTenant) {
        // Update existing tenant
        const updatedTenants = tenants.map(tenant => 
          tenant.id === editingTenant.id 
            ? { ...tenant, ...tenantData, updatedAt: new Date() }
            : tenant
        );
        setState({ tenants: updatedTenants });
        toast({
          title: "Success",
          description: "Tenant has been updated successfully.",
        });
      } else {
        // Add new tenant
        const newTenant: Tenant = {
          id: String(tenants.length + 1),
          ...tenantData,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setState({ tenants: [...tenants, newTenant] });
        toast({
          title: "Success",
          description: "Tenant has been registered successfully.",
        });
      }
      setOpen(false);
      setEditingTenant(null);
      form.reset();
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: editingTenant 
          ? "Failed to update tenant. Please try again."
          : "Failed to register tenant. Please try again.",
      });
    }
  };

  // --- handleEdit ---
  const handleEdit = (tenant: Tenant) => {
    setEditingTenant(tenant);
    
    // Find the block that contains this unit
    const blockForUnit = blocks.find(block => 
      block.units.includes(tenant.unitId)
    );
    
    form.reset({
      propertyId: tenant.propertyId,
      name: tenant.name,
      email: tenant.email,
      phone: tenant.phone,
      blockId: blockForUnit?.id || "",
      unitId: tenant.unitId,
      status: tenant.status,
      type: tenant.type,
      idNumber: tenant.idNumber,
    });
    
    // Set available units for the block
    if (blockForUnit) {
      setAvailableUnits(blockForUnit.units);
    }
    
    setOpen(true);
  };

  const handleDelete = async (tenant: Tenant) => {
    try {
      const filteredTenants = tenants.filter(t => t.id !== tenant.id);
      setState({ tenants: filteredTenants });
      toast({
        title: "Success",
        description: "Tenant has been deleted successfully.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete tenant. Please try again.",
      });
    }
  };

  // DataTable columns configuration
  const columns = [
    {
      key: "name",
      header: "Name",
      cell: (tenant: Tenant) => (
        <div>
          <div className="font-medium">{tenant.name}</div>
          <div className="text-sm text-muted-foreground">{tenant.email}</div>
        </div>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      cell: (tenant: Tenant) => tenant.phone,
    },
    {
      key: "block",
      header: "Block",
      cell: (tenant: Tenant) => {
        const blockForUnit = blocks.find(block => 
          block.units.includes(tenant.unitId)
        );
        return blockForUnit ? blockForUnit.name : "Unknown Block";
      },
    },
    {
      key: "unitId",
      header: "Unit",
      cell: (tenant: Tenant) => tenant.unitId,
    },
    {
      key: "status",
      header: "Status",
      cell: (tenant: Tenant) => (
        <Badge variant={tenant.status === "active" ? "default" : "secondary"}>
          {tenant.status}
        </Badge>
      ),
    },
    {
      key: "type",
      header: "Type",
      cell: (tenant: Tenant) => tenant.type,
    },
    {
      key: "idNumber",
      header: "ID Number",
      cell: (tenant: Tenant) => tenant.idNumber,
    },
    {
      key: "actions",
      header: "Actions",
      cell: (tenant: Tenant) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(tenant)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(tenant)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="py-10">
      <div className="space-y-6">
            {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Tenant Management</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage and monitor tenant information
                </p>
              </div>
            </div>

            {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Total Tenants</div>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{filteredTenants.length}</div>
                  <p className="text-xs text-muted-foreground">Active and pending tenants</p>
                </CardContent>
              </Card>
          <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Active Tenants</div>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {filteredTenants.filter(t => t.status === "active").length}
                  </div>
                  <p className="text-xs text-muted-foreground">Currently active tenants</p>
                </CardContent>
              </Card>
          <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Monthly Revenue</div>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${filteredTenants.reduce((sum, t) => sum + (t.status === "active" ? t.rent : 0), 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">Total monthly rent</p>
                </CardContent>
              </Card>
            </div>

            {/* Tenants Table */}
            <Card className="shadow-lg">
              <CardHeader>
                <div className="text-lg font-semibold">Tenants List</div>
                <p className="text-sm text-muted-foreground">View and manage all tenants</p>
              </CardHeader>
              <CardContent className="p-4">
                {/* Search and Filter */}
                <div className="px-6 pb-6">
                  <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 mb-4">
                  <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
                    <div className="relative w-full max-w-full md:max-w-sm">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search tenants..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                      />
                    </div>
                  </div>
                  <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full sm:w-auto">
                        <UserPlus className="h-4 w-4 mr-1" />
                        Add Tenant
                      </Button>
                    </DialogTrigger>
                     <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
                      <DialogHeader>
                        <DialogTitle>
                          {editingTenant ? 'Edit Tenant' : 'Add New Tenant'}
                        </DialogTitle>
                      </DialogHeader>
                      <Form {...form}>
                         <form id="tenant-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                          <div className="space-y-4">
                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "name"> }) => (
                                <FormItem>
                                  <FormLabel>Full Name</FormLabel>
                                  <FormControl>
                                     <Input 
                                       placeholder="Enter tenant's full name" 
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
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "email"> }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                     <Input 
                                       type="email" 
                                       placeholder="Enter tenant's email address" 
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
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "phone"> }) => (
                                <FormItem>
                                  <FormLabel>Phone</FormLabel>
                                  <FormControl>
                                     <Input 
                                       type="tel" 
                                       placeholder="Enter tenant's phone number" 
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
                               name="blockId"
                               render={({ field }: { field: ControllerRenderProps<TenantFormData, "blockId"> }) => (
                                 <FormItem>
                                   <FormLabel>Block</FormLabel>
                                   <Select 
                                     onValueChange={(value) => {
                                       field.onChange(value);
                                       // Update available units when block changes
                                       const selectedBlock = blocks.find(block => block.id === value);
                                       if (selectedBlock) {
                                         setAvailableUnits(selectedBlock.units);
                                       } else {
                                         setAvailableUnits([]);
                                       }
                                       // Clear unit selection when block changes
                                       form.setValue("unitId", "");
                                     }} 
                                     defaultValue={field.value}
                                   >
                                     <FormControl>
                                       <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                                         <SelectValue placeholder="Select a block" />
                                       </SelectTrigger>
                                     </FormControl>
                                     <SelectContent>
                                       {blocks.map((block) => (
                                         <SelectItem key={block.id} value={block.id}>
                                           {block.name}
                                         </SelectItem>
                                       ))}
                                     </SelectContent>
                                   </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="unitId"
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "unitId"> }) => (
                                <FormItem>
                                  <FormLabel>Unit</FormLabel>
                                   <Select 
                                     onValueChange={field.onChange} 
                                     defaultValue={field.value}
                                     disabled={!form.watch("blockId")}
                                   >
                                  <FormControl>
                                       <SelectTrigger className="border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200">
                                         <SelectValue placeholder={form.watch("blockId") ? "Select a unit" : "Select a block first"} />
                                       </SelectTrigger>
                                  </FormControl>
                                     <SelectContent>
                                       {availableUnits.map((unit) => (
                                         <SelectItem key={unit} value={unit}>
                                           {unit}
                                         </SelectItem>
                                       ))}
                                     </SelectContent>
                                   </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="type"
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "type"> }) => (
                                <FormItem>
                                  <FormLabel>Type</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select type" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="Individual">Individual</SelectItem>
                                      <SelectItem value="Corporate">Corporate</SelectItem>
                                      <SelectItem value="Student">Student</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="status"
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "status"> }) => (
                                <FormItem>
                                  <FormLabel>Status</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="active">Active</SelectItem>
                                      <SelectItem value="pending">Pending</SelectItem>
                                       <SelectItem value="inactive">Inactive</SelectItem>
                                       <SelectItem value="suspended">Suspended</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="idNumber"
                              render={({ field }: { field: ControllerRenderProps<TenantFormData, "idNumber"> }) => (
                                <FormItem>
                                  <FormLabel>ID Number</FormLabel>
                                  <FormControl>
                                     <Input 
                                       placeholder="Enter tenant's ID number" 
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
                             <Button variant="outline" type="button" onClick={() => setOpen(false)}>
                               Cancel
                             </Button>
                             <Button type="submit">
                              {editingTenant ? 'Update Tenant' : 'Add Tenant'}
                            </Button>
                           </DialogFooter>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                  </div>
                </div>
                          
            {/* DataTable Component */}
            <DataTable
              data={filteredTenants}
              columns={columns}
              pageSize={10}
              searchKey="name"
            />
              </CardContent>
            </Card>
      </div>
    </div>
  );
} 