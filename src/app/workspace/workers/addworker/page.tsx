"use client";

import { useState } from "react";

import { Button } from '@/components/ui/unified/Button';
import { Input } from '@/components/ui/unified/Input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/unified/Card';
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Users, Shield, Clock, Pencil, Trash2, Search, Eye } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, ControllerRenderProps } from "react-hook-form";
import * as z from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";


import { DataTable } from "@/components/ui/data-table";
import { Worker } from "@/types/business";
import { useWorkerStore } from '@/hooks/stores/unifiedStoreHook';

const workerFormSchema = z.object({
  workerId: z.string().min(1, "Worker ID is required"),
  isUser: z.boolean(),
  isEmployee: z.boolean(),
  title: z.enum(["Mr.", "Mrs.", "Ms.", "Dr.", "Prof.", "Hon."]),
  fullName: z.string().min(1, "Full name is required"),
  workerPicture: z.any().optional(),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  idNumber: z.string().min(1, "ID number is required"),
  policeClearanceNumber: z.string().optional(),
  policeClearanceExpiry: z.date().optional(),
  status: z.enum(["active", "suspended", "blacklisted"]),
  nextOfKinName: z.string().optional(),
  nextOfKinRelationship: z.string().optional(),
  nextOfKinPhone: z.string().optional(),
  workerType: z.enum(["Cleaner", "Gardener", "Maintenance", "Security", "Other"]),
  shift: z.enum(["Morning", "Afternoon", "Night", "Flexible"]),
  location: z.string().min(1, "Location is required"),
  licenseNumber: z.string().min(1, "License number is required"),
  licenseExpiry: z.date(),
  propertyId: z.string().min(1, "Property ID is required"),
  hireDate: z.date(),
  salary: z.number().min(0, "Salary must be positive"),
});

type WorkerFormValues = z.infer<typeof workerFormSchema>;

export default function WorkersPage() {
  const { state, setState } = useWorkerStore();
  const { workers } = state;

  // Sample data for workers
  const sampleWorkers: Worker[] = [
    {
      id: "1",
      propertyId: "PROP-001",
      workerId: "EMP001",
      fullName: "John Smith",
      email: "john.smith@example.com",
      phone: "+1-555-0101",
      idNumber: "ID123456",
      workerType: "Security",
      shift: "Night",
      location: "Building A",
      status: "active",
      hireDate: new Date("2023-01-15"),
      salary: 3500,
      lastActive: new Date(),
      isUser: true,
      isEmployee: true,
      title: "Mr.",
      createdAt: new Date("2023-01-15"),
      updatedAt: new Date(),
      nextOfKin: {
        name: "Jane Smith",
        relationship: "Spouse",
        phone: "+1-555-0102"
      }
    },
    {
      id: "2",
      propertyId: "PROP-001",
      workerId: "EMP002",
      fullName: "Maria Garcia",
      email: "maria.garcia@example.com",
      phone: "+1-555-0103",
      idNumber: "ID123457",
      workerType: "Cleaner",
      shift: "Morning",
      location: "Building B",
      status: "active",
      hireDate: new Date("2023-02-20"),
      salary: 2800,
      lastActive: new Date(),
      isUser: false,
      isEmployee: true,
      title: "Ms.",
      createdAt: new Date("2023-02-20"),
      updatedAt: new Date()
    },
    {
      id: "3",
      propertyId: "PROP-001",
      workerId: "EMP003",
      fullName: "David Johnson",
      email: "david.johnson@example.com",
      phone: "+1-555-0104",
      idNumber: "ID123458",
      workerType: "Maintenance",
      shift: "Flexible",
      location: "Building C",
      status: "suspended",
      hireDate: new Date("2023-03-10"),
      salary: 3200,
      lastActive: new Date(),
      isUser: true,
      isEmployee: true,
      title: "Mr.",
      createdAt: new Date("2023-03-10"),
      updatedAt: new Date()
    },
    {
      id: "4",
      propertyId: "PROP-001",
      workerId: "EMP004",
      fullName: "Sarah Wilson",
      email: "sarah.wilson@example.com",
      phone: "+1-555-0105",
      idNumber: "ID123459",
      workerType: "Gardener",
      shift: "Afternoon",
      location: "Building A",
      status: "active",
      hireDate: new Date("2023-04-05"),
      salary: 2600,
      lastActive: new Date(),
      isUser: false,
      isEmployee: true,
      title: "Mrs.",
      createdAt: new Date("2023-04-05"),
      updatedAt: new Date()
    },
    {
      id: "5",
      propertyId: "PROP-001",
      workerId: "EMP005",
      fullName: "Michael Brown",
      email: "michael.brown@example.com",
      phone: "+1-555-0106",
      idNumber: "ID123460",
      workerType: "Security",
      shift: "Morning",
      location: "Building B",
      status: "active",
      hireDate: new Date("2023-05-12"),
      salary: 3400,
      lastActive: new Date(),
      isUser: true,
      isEmployee: true,
      title: "Mr.",
      createdAt: new Date("2023-05-12"),
      updatedAt: new Date()
    }
  ];

  // Use sample data if no workers exist
  const displayWorkers = (workers && workers.length > 0) ? workers : sampleWorkers;

  // Local UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [_workerPicture, setWorkerPicture] = useState<File | null>(null);


  const form = useForm<WorkerFormValues>({
    resolver: zodResolver(workerFormSchema),
    defaultValues: {
      workerId: "",
      isUser: false,
      isEmployee: false,
      title: "Mr.",
      fullName: "",
      workerPicture: null,
      phone: "",
      email: "",
      idNumber: "",
      policeClearanceNumber: undefined,
      policeClearanceExpiry: undefined,
      status: "active",
      nextOfKinName: undefined,
      nextOfKinRelationship: undefined,
      nextOfKinPhone: undefined,
      workerType: "Cleaner",
      shift: "Morning",
      location: "",
      licenseNumber: "",
      licenseExpiry: new Date(),
      propertyId: "",
      hireDate: new Date(),
      salary: 0,
    },
  });

  const stats = {
    totalWorkers: displayWorkers.length,
    activeWorkers: displayWorkers.filter(w => w.status === "active").length,
    onDutyWorkers: Math.floor(displayWorkers.length * 0.6), // Example calculation
    expiringLicenses: displayWorkers.filter(w => {
      if (!w.licenseExpiry) return false;
      const daysUntilExpiry = Math.ceil(
        (w.licenseExpiry.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );
      return daysUntilExpiry <= 30;
    }).length,
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  // Local worker management functions
  const addWorker = (worker: Omit<Worker, "id" | "createdAt" | "updatedAt">) => {
    const newWorker = {
      ...worker,
      id: String(workers?.length || 0 + 1),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setState({ workers: [...(workers || []), newWorker] });
  };

  const updateWorker = (id: string, data: Partial<Worker>) => {
    const updatedWorkers = (workers || []).map(worker => 
      worker.id === id 
        ? { ...worker, ...data, updatedAt: new Date() }
        : worker
    );
    setState({ workers: updatedWorkers });
  };

  const deleteWorker = (id: string) => {
    const filteredWorkers = (workers || []).filter(worker => worker.id !== id);
    setState({ workers: filteredWorkers });
  };

  // Helper function to map Status to form schema status
  const mapStatusToFormSchema = (status: "active" | "inactive" | "pending" | "suspended"): "active" | "suspended" | "blacklisted" => {
    switch (status) {
      case "active":
        return "active";
      case "suspended":
        return "suspended";
      case "inactive":
      case "pending":
        return "active";
      default:
        return "active";
    }
  };

  const handleEditWorker = (worker: Worker) => {
    setSelectedWorker(worker);
    form.reset({
      workerId: worker.workerId,
      isUser: worker.isUser,
      isEmployee: worker.isEmployee,
      title: worker.title || "Mr.",
      fullName: worker.fullName,
      workerPicture: null,
      phone: worker.phone,
      email: worker.email,
      idNumber: worker.idNumber,
      policeClearanceNumber: worker.policeClearanceNumber || undefined,
      policeClearanceExpiry: worker.policeClearanceExpiry || undefined,
      status: mapStatusToFormSchema(worker.status),
      nextOfKinName: worker.nextOfKin?.name || undefined,
      nextOfKinRelationship: worker.nextOfKin?.relationship || undefined,
      nextOfKinPhone: worker.nextOfKin?.phone || undefined,
      workerType: worker.workerType,
      shift: worker.shift,
      location: worker.location,
      licenseNumber: worker.licenseNumber || "",
      licenseExpiry: worker.licenseExpiry || new Date(),
      propertyId: worker.propertyId,
      hireDate: worker.hireDate,
      salary: worker.salary,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteWorker = (workerId: string) => {
    try {
      deleteWorker(workerId);
    } catch (error) {
      console.error("Failed to delete worker:", error);
    }
  };

  const handleViewWorkerDetails = (worker: Worker) => {
    // Navigate to worker profile page
    window.location.href = `/workspace/workers/${worker.id}`;
  };

  const handleAddWorker = (data: WorkerFormValues) => {
    try {
      const newWorker: Omit<Worker, "id" | "createdAt" | "updatedAt"> = {
        propertyId: "PROP-001", // Default property ID
        workerId: data.workerId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        idNumber: data.idNumber,
        workerType: data.workerType,
        shift: data.shift,
        location: data.location,
        status: data.status === 'blacklisted' ? 'suspended' : data.status as "active" | "inactive" | "pending" | "suspended",
        hireDate: new Date(), // Default to current date
        salary: data.salary,
        lastActive: new Date(),
        isUser: data.isUser,
        isEmployee: data.isEmployee,
        title: data.title,
        policeClearanceNumber: data.policeClearanceNumber,
        policeClearanceExpiry: data.policeClearanceExpiry,
        licenseNumber: data.licenseNumber,
        licenseExpiry: data.licenseExpiry,
        nextOfKin: data.nextOfKinName ? {
          name: data.nextOfKinName,
          relationship: data.nextOfKinRelationship || "",
          phone: data.nextOfKinPhone || "",
        } : undefined,
      };

      addWorker(newWorker);
      setAddDialogOpen(false);
      form.reset();
      setWorkerPicture(null);
    } catch (error) {
      console.error("Failed to add worker:", error);
    }
  };

  const handleUpdateWorker = (data: WorkerFormValues) => {
    if (!selectedWorker) return;

    try {
      const updatedWorker: Partial<Worker> = {
        workerId: data.workerId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        idNumber: data.idNumber,
        workerType: data.workerType,
        shift: data.shift,
        location: data.location,
        status: data.status === 'blacklisted' ? 'suspended' : data.status as "active" | "inactive" | "pending" | "suspended",
        salary: data.salary,
        isUser: data.isUser,
        isEmployee: data.isEmployee,
        title: data.title,
        policeClearanceNumber: data.policeClearanceNumber,
        policeClearanceExpiry: data.policeClearanceExpiry,
        licenseNumber: data.licenseNumber,
        licenseExpiry: data.licenseExpiry,
        nextOfKin: data.nextOfKinName ? {
          name: data.nextOfKinName,
          relationship: data.nextOfKinRelationship || "",
          phone: data.nextOfKinPhone || "",
        } : undefined,
      };

      updateWorker(selectedWorker.id, updatedWorker);
      setEditDialogOpen(false);
      setSelectedWorker(null);
      form.reset();
    } catch (error) {
      console.error("Failed to update worker:", error);
    }
  };

  // Filter workers based on search and status
  const filteredWorkers = displayWorkers.filter((worker) => {
    const matchesSearch = worker.fullName.toLowerCase().includes(searchQuery) ||
                         worker.workerId.toLowerCase().includes(searchQuery) ||
                         worker.email.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === "all" || worker.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Define columns for DataTable
  const columns = [
    {
      key: "fullName",
      header: "Worker",
      cell: (worker: Worker) => (
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">
              {worker.fullName.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <div className="font-medium">{worker.fullName}</div>
            <div className="text-sm text-muted-foreground">{worker.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "workerType",
      header: "Type",
      cell: (worker: Worker) => <Badge variant="outline">{worker.workerType}</Badge>,
    },
    {
      key: "shift",
      header: "Shift",
      cell: (worker: Worker) => <Badge variant="secondary">{worker.shift}</Badge>,
    },
    {
      key: "location",
      header: "Location",
      cell: (worker: Worker) => worker.location,
    },
    {
      key: "status",
      header: "Status",
      cell: (worker: Worker) => (
        <Badge
          variant={
            worker.status === "active" ? "default" :
            worker.status === "suspended" ? "secondary" : "destructive"
          }
        >
          {worker.status}
        </Badge>
      ),
    },
         {
       key: "actions",
       header: "Actions",
       cell: (worker: Worker) => (
         <div className="flex items-center space-x-2">
           <TooltipProvider>
             <Tooltip>
               <TooltipTrigger asChild>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => handleViewWorkerDetails(worker)}
                 >
                   <Eye className="h-4 w-4" />
                 </Button>
               </TooltipTrigger>
               <TooltipContent>View Details</TooltipContent>
             </Tooltip>
           </TooltipProvider>
           <TooltipProvider>
             <Tooltip>
               <TooltipTrigger asChild>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => handleEditWorker(worker)}
                 >
                   <Pencil className="h-4 w-4" />
                 </Button>
               </TooltipTrigger>
               <TooltipContent>Edit Worker</TooltipContent>
             </Tooltip>
           </TooltipProvider>
           <TooltipProvider>
             <Tooltip>
               <TooltipTrigger asChild>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => handleDeleteWorker(worker.id)}
                 >
                   <Trash2 className="h-4 w-4" />
                 </Button>
               </TooltipTrigger>
               <TooltipContent>Delete Worker</TooltipContent>
             </Tooltip>
           </TooltipProvider>
         </div>
       ),
     },
  ];

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workers</h1>
          <p className="text-muted-foreground">
            Manage worker information and assignments
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalWorkers}</div>
            <p className="text-xs text-muted-foreground">
              All registered workers
            </p>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Workers</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeWorkers}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Duty</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.onDutyWorkers}</div>
            <p className="text-xs text-muted-foreground">
              Currently working
            </p>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Licenses</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.expiringLicenses}</div>
            <p className="text-xs text-muted-foreground">
              Within 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Workers Table */}
       <Card className="shadow-lg mb-6">
        <CardHeader>
          <CardTitle>Worker Management</CardTitle>
          <CardDescription>
            View and manage all workers in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search workers..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="blacklisted">Blacklisted</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <Button onClick={() => setAddDialogOpen(true)}>
               <Users className="mr-2 h-4 w-4" />
               Add Worker
                    </Button>
          </div>

                     {/* DataTable Component */}
           <DataTable
             data={filteredWorkers}
             columns={columns}
             pageSize={10}
             searchKey="fullName"
           />
        </CardContent>
      </Card>

      {/* Add/Edit Worker Dialog */}
      <Dialog open={addDialogOpen || editDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setAddDialogOpen(false);
          setEditDialogOpen(false);
          setSelectedWorker(null);
          form.reset();
        }
      }}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedWorker ? "Edit Worker" : "Add New Worker"}
            </DialogTitle>
            <DialogDescription>
              Fill in the worker's information below. All fields marked with * are required.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(selectedWorker ? handleUpdateWorker : handleAddWorker)}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="workerId"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "workerId"> }) => (
                    <FormItem>
                      <FormLabel>Worker ID *</FormLabel>
                      <FormControl>
                        <Input placeholder="EMP001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "title"> }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select title" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Mr.">Mr.</SelectItem>
                          <SelectItem value="Mrs.">Mrs.</SelectItem>
                          <SelectItem value="Ms.">Ms.</SelectItem>
                          <SelectItem value="Dr.">Dr.</SelectItem>
                          <SelectItem value="Prof.">Prof.</SelectItem>
                          <SelectItem value="Hon.">Hon.</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="fullName"
                render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "fullName"> }) => (
                  <FormItem>
                    <FormLabel>Full Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "email"> }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "phone"> }) => (
                    <FormItem>
                      <FormLabel>Phone *</FormLabel>
                      <FormControl>
                        <Input placeholder="+1-555-0101" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="workerType"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "workerType"> }) => (
                    <FormItem>
                      <FormLabel>Worker Type *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Cleaner">Cleaner</SelectItem>
                          <SelectItem value="Gardener">Gardener</SelectItem>
                          <SelectItem value="Maintenance">Maintenance</SelectItem>
                          <SelectItem value="Security">Security</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="shift"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "shift"> }) => (
                    <FormItem>
                      <FormLabel>Shift *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select shift" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Morning">Morning</SelectItem>
                          <SelectItem value="Afternoon">Afternoon</SelectItem>
                          <SelectItem value="Night">Night</SelectItem>
                          <SelectItem value="Flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "location"> }) => (
                    <FormItem>
                      <FormLabel>Location *</FormLabel>
                      <FormControl>
                        <Input placeholder="Building A" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="salary"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "salary"> }) => (
                    <FormItem>
                      <FormLabel>Salary *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="2500"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="isUser"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "isUser"> }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">System User</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          Can access the system
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isEmployee"
                  render={({ field }: { field: ControllerRenderProps<WorkerFormValues, "isEmployee"> }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Employee</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          Full-time employee
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => {
                  setAddDialogOpen(false);
                  setEditDialogOpen(false);
                  setSelectedWorker(null);
                  form.reset();
                }}>
                  Cancel
                </Button>
                <Button type="submit">
                  {selectedWorker ? "Update Worker" : "Add Worker"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
} 