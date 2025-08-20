"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Users, Pencil, Trash2, MoreHorizontal, Eye } from 'lucide-react';
import { Input } from '@/components/ui/unified';
import { DataTable } from '@/components/ui/data-table';
import { SearchBar } from '@/components/ui/SearchBar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,  } from '@/components/ui/dialog';
import { Label } from '@/components/ui/unified';
import { toast } from "@/components/ui/use-toast";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useParams } from "next/navigation";
import { Resident, ResidentFormData } from '@/types/business';
import { notFound } from "next/navigation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {  } from '@/components/ui/tooltip';



// Add Vehicle type
type Vehicle = {
  id: string;
  make: string;
  model: string;
  licensePlate: string;
  residentId: string;
};

// Mock data for residents
const mockResidents: Resident[] = [
  {
    id: "RES-001",
    propertyId: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    unitId: "UNIT-001",
    status: "active",
    type: "Individual",
    leaseStart: new Date("2023-01-15"),
    leaseEnd: new Date("2024-01-15"),
    rent: 2200,
    idNumber: "ID123456789",
    deposit: 2200,
    paymentMethod: "Bank Transfer",
    contractHolder: true,
    emergencyContact: "Jane Smith",
    emergencyPhone: "+1 (555) 987-6543",
    moveInDate: new Date("2023-01-15"),
    notes: "Reliable tenant, always pays on time",
    createdAt: new Date("2023-01-10"),
    updatedAt: new Date("2023-12-01")
  },
  {
    id: "RES-002",
    propertyId: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 234-5678",
    unitId: "UNIT-002",
    status: "active",
    type: "Individual",
    leaseStart: new Date("2023-03-01"),
    leaseEnd: new Date("2024-03-01"),
    rent: 2400,
    idNumber: "ID987654321",
    deposit: 2400,
    paymentMethod: "Mobile Money",
    contractHolder: true,
    emergencyContact: "Mike Johnson",
    emergencyPhone: "+1 (555) 876-5432",
    moveInDate: new Date("2023-03-01"),
    notes: "Student tenant, quiet and respectful",
    createdAt: new Date("2023-02-15"),
    updatedAt: new Date("2023-11-15")
  },
  {
    id: "RES-003",
    propertyId: "1",
    name: "TechCorp Solutions",
    email: "leasing@techcorp.com",
    phone: "+1 (555) 345-6789",
    unitId: "UNIT-003",
    status: "active",
    type: "Corporate",
    leaseStart: new Date("2023-06-01"),
    leaseEnd: new Date("2025-06-01"),
    rent: 3500,
    idNumber: "CORP456789",
    deposit: 3500,
    paymentMethod: "Bank Transfer",
    contractHolder: true,
    emergencyContact: "HR Department",
    emergencyPhone: "+1 (555) 765-4321",
    moveInDate: new Date("2023-06-01"),
    notes: "Corporate lease for employee housing",
    createdAt: new Date("2023-05-15"),
    updatedAt: new Date("2023-12-01")
  },
  {
    id: "RES-004",
    propertyId: "1",
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+1 (555) 456-7890",
    unitId: "UNIT-004",
    status: "pending",
    type: "Student",
    leaseStart: new Date("2024-01-01"),
    leaseEnd: new Date("2024-12-31"),
    rent: 1800,
    idNumber: "STU789012",
    deposit: 1800,
    paymentMethod: "Cash",
    contractHolder: true,
    emergencyContact: "Robert Davis",
    emergencyPhone: "+1 (555) 654-3210",
    moveInDate: new Date("2024-01-01"),
    notes: "New student tenant, background check pending",
    createdAt: new Date("2023-12-15"),
    updatedAt: new Date("2023-12-15")
  }
];

export default function ResidentsPage() {
  const params = useParams();
  
  if (!params.propertyId || typeof params.propertyId !== 'string') {
    notFound();
  }

  const propertyId = params.propertyId;
  
  // Mock state management
  const [residents, setResidents] = useState<Resident[]>(mockResidents);
  const [isLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive" | "pending" | "suspended">("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResident, setEditingResident] = useState<Resident | null>(null);

  // Filter residents based on search query and status filter
  const filteredResidents = residents.filter((resident) => {
    const matchesSearch =
      resident.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resident.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resident.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resident.idNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resident.unitId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || resident.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: residents.length,
    active: residents.filter(r => r.status === "active").length,
    inactive: residents.filter(r => r.status === "inactive").length,
    pending: residents.filter(r => r.status === "pending").length,
    suspended: residents.filter(r => r.status === "suspended").length,
    totalRent: residents.reduce((sum, r) => sum + r.rent, 0),
    totalDeposits: residents.reduce((sum, r) => sum + r.deposit, 0)
  };

  // Helper function to get status badge styling
  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-500/10 text-green-500",
      inactive: "bg-gray-500/10 text-gray-500",
      pending: "bg-yellow-500/10 text-yellow-500",
      suspended: "bg-red-500/10 text-red-500",
    };
    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{status}</Badge>;
  };

  // Vehicles state
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [_isAddVehicleDialogOpen, setIsAddVehicleDialogOpen] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    make: '',
    model: '',
    licensePlate: '',
    residentId: '',
    qrCode: '',
    parkingSpace: ''
  });

  // Add Resident form state for custom fields
  const [_residentForm, _setResidentForm] = useState({
    contractHolder: false,
    emergencyContact: '',
    emergencyPhone: '',
    moveInDate: '',
    moveOutDate: '',
    notes: ''
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ResidentFormData>();

  // Mock CRUD functions
  const createResident = async (data: ResidentFormData) => {
    setIsCreating(true);
    try {
      const newResident: Resident = {
        id: `RES-${String(residents.length + 1).padStart(3, '0')}`,
        propertyId: propertyId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        unitId: data.unitId,
        status: data.status,
        type: data.type,
        leaseStart: new Date(data.leaseStart),
        leaseEnd: new Date(data.leaseEnd),
        rent: data.rent,
        idNumber: data.idNumber,
        deposit: data.deposit,
        paymentMethod: data.paymentMethod,
        contractHolder: data.contractHolder,
        emergencyContact: data.emergencyContact,
        emergencyPhone: data.emergencyPhone,
        moveInDate: data.moveInDate ? new Date(data.moveInDate) : undefined,
        moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : undefined,
        notes: data.notes,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      setResidents([...residents, newResident]);
      toast({ title: "Success", description: "Resident added successfully" });
    } catch {
      toast({ title: "Error", description: "Failed to add resident", variant: "destructive" });
    } finally {
      setIsCreating(false);
    }
  };

  const updateResident = async (id: string, data: Partial<ResidentFormData>) => {
    setIsUpdating(true);
    try {
      setResidents(residents.map(resident => 
        resident.id === id 
          ? {
              ...resident,
              ...data,
              leaseStart: data.leaseStart ? new Date(data.leaseStart) : resident.leaseStart,
              leaseEnd: data.leaseEnd ? new Date(data.leaseEnd) : resident.leaseEnd,
              moveInDate: data.moveInDate ? new Date(data.moveInDate) : resident.moveInDate,
              moveOutDate: data.moveOutDate ? new Date(data.moveOutDate) : resident.moveOutDate,
              updatedAt: new Date()
            }
          : resident
      ));
      toast({ title: "Success", description: "Resident updated successfully" });
    } catch {
      toast({ title: "Error", description: "Failed to update resident", variant: "destructive" });
    } finally {
      setIsUpdating(false);
    }
  };

  const deleteResident = async (id: string) => {
    setIsDeleting(true);
    try {
      setResidents(residents.filter(resident => resident.id !== id));
      toast({ title: "Success", description: "Resident deleted successfully" });
    } catch {
      toast({ title: "Error", description: "Failed to delete resident", variant: "destructive" });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmitForm = async (data: ResidentFormData) => {
    try {
      if (editingResident) {
        await updateResident(editingResident.id, data);
      } else {
        await createResident(data);
      }
      setIsDialogOpen(false);
      setEditingResident(null);
      reset();
    } catch {
      // Error handling is done in the functions above
    }
  };

  const handleEdit = (resident: Resident) => {
    setEditingResident(resident);
    setIsDialogOpen(true);
  };

  const handleDelete = async (resident: Resident) => {
    if (confirm("Are you sure you want to delete this resident?")) {
      try {
        await deleteResident(resident.id);
      } catch {
        // Error handling is done in the function above
      }
    }
  };

  const _handleAddVehicle = () => {
    if (!newVehicle.make || !newVehicle.model || !newVehicle.licensePlate) {
      toast({ title: "Error", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }

    const vehicle: Vehicle = {
      id: `VEH-${Date.now()}`,
      make: newVehicle.make,
      model: newVehicle.model,
      licensePlate: newVehicle.licensePlate,
      residentId: newVehicle.residentId,
    };

    setVehicles([...vehicles, vehicle]);
    setNewVehicle({
      make: '',
      model: '',
      licensePlate: '',
      residentId: '',
      qrCode: '',
      parkingSpace: ''
    });
    setIsAddVehicleDialogOpen(false);
    toast({ title: "Success", description: "Vehicle added successfully" });
  };

  // Handle search and filter changes
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleStatusFilterChange = (status: "all" | "active" | "inactive" | "pending" | "suspended") => {
    setStatusFilter(status);
  };

  const _clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
  };

  // Define columns for DataTable
  const columns = [
    {
      key: "name",
      header: "Name",
    },
    {
      key: "email",
      header: "Email",
    },
    {
      key: "phone",
      header: "Phone",
    },
    {
      key: "unitId",
      header: "Unit",
    },
    {
      key: "status",
      header: "Status",
      cell: (resident: Resident) => getStatusBadge(resident.status),
    },
    {
      key: "type",
      header: "Type",
      cell: (resident: Resident) => <Badge variant="outline">{resident.type}</Badge>,
    },
    {
      key: "rent",
      header: "Rent",
      cell: (resident: Resident) => `$${resident.rent?.toLocaleString()}`,
    },
    {
      key: "actions",
      header: "",
      cell: (resident: Resident) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {resident.unitId && (
              <DropdownMenuItem 
                onClick={() => window.location.href = `/workspace/property-management/${propertyId}/units/${resident.unitId}?dev=true`}
              >
                <Eye className="h-4 w-4 mr-2" />
                View Unit Details
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => handleEdit(resident)}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit Resident
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => handleDelete(resident)}
              className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Resident
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

    return (
    <div className="space-y-6">

      

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Residents</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
            <div className="text-sm text-muted-foreground">Active</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{stats.inactive}</div>
            <div className="text-sm text-muted-foreground">Inactive</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">{stats.suspended}</div>
            <div className="text-sm text-muted-foreground">Suspended</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Residents</CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage and view all residents for this property.
            </p>
        </CardHeader>
        
        {/* Search and Filters Section */}
        <div className="px-6 pb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <SearchBar
                placeholder="Search residents..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <Select value={statusFilter} onValueChange={(value) => handleStatusFilterChange(value as "all" | "active" | "inactive" | "pending" | "suspended")}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setIsDialogOpen(true)} disabled={isCreating} className="w-full sm:w-auto">
              <Users className="h-4 w-4 mr-2" />
              Add Resident
            </Button>
          </div>
        </div>
        
        <CardContent>
          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Loading residents...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

           {/* Residents DataTable */}
          {!isLoading && !error && (
             <DataTable
               data={filteredResidents}
               columns={columns}
               pageSize={10}
               searchKey="name"
             />
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Resident Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
         <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>
              {editingResident ? "Edit Resident" : "Add New Resident"}
            </DialogTitle>
          </DialogHeader>
                     <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-4 flex-1 overflow-y-auto">
             <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name <span className="text-primary">*</span></Label>
                <Input
                  id="name"
                   placeholder="Enter resident's full name"
                  {...register("name", { required: "Name is required" })}
                  defaultValue={editingResident?.name}
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email <span className="text-primary">*</span></Label>
                <Input
                  id="email"
                  type="email"
                   placeholder="Enter email address"
                  {...register("email", { required: "Email is required" })}
                  defaultValue={editingResident?.email}
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                   placeholder="Enter phone number"
                  {...register("phone")}
                  defaultValue={editingResident?.phone}
                />
              </div>
                              <div className="space-y-2">
                  <Label htmlFor="unitId">Unit ID</Label>
                  <Select
                    defaultValue={editingResident?.unitId || "none"}
                                      onValueChange={(_value) => {
                    // Handle unit selection
                  }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a unit" />
                    </SelectTrigger>
                                         <SelectContent className="max-h-[200px] overflow-y-auto">
                       <SelectItem value="none">No Unit Assigned</SelectItem>
                       <SelectItem value="UNIT-001">UNIT-001 (101 - Block A)</SelectItem>
                       <SelectItem value="UNIT-002">UNIT-002 (102 - Block A)</SelectItem>
                       <SelectItem value="UNIT-003">UNIT-003 (103 - Block A)</SelectItem>
                       <SelectItem value="UNIT-004">UNIT-004 (201 - Block B)</SelectItem>
                       <SelectItem value="UNIT-005">UNIT-005 (202 - Block B)</SelectItem>
                       <SelectItem value="UNIT-006">UNIT-006 (203 - Block B)</SelectItem>
                       <SelectItem value="UNIT-007">UNIT-007 (301 - Block C)</SelectItem>
                       <SelectItem value="UNIT-008">UNIT-008 (302 - Block C)</SelectItem>
                       <SelectItem value="UNIT-009">UNIT-009 (303 - Block C)</SelectItem>
                       <SelectItem value="UNIT-010">UNIT-010 (401 - Block D)</SelectItem>
                       <SelectItem value="UNIT-011">UNIT-011 (402 - Block D)</SelectItem>
                       <SelectItem value="UNIT-012">UNIT-012 (403 - Block D)</SelectItem>
                     </SelectContent>
                  </Select>
                </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  defaultValue={editingResident?.status || "active"}
                  onValueChange={(_value) => {
                    // Handle status change
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  defaultValue={editingResident?.type || "Individual"}
                  onValueChange={(_value) => {
                    // Handle type change
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Individual">Individual</SelectItem>
                    <SelectItem value="Corporate">Corporate</SelectItem>
                    <SelectItem value="Student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rent">Rent</Label>
                <Input
                  id="rent"
                  type="number"
                   placeholder="Enter monthly rent amount"
                  {...register("rent", { valueAsNumber: true })}
                  defaultValue={editingResident?.rent}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deposit">Deposit</Label>
                <Input
                  id="deposit"
                  type="number"
                   placeholder="Enter deposit amount"
                  {...register("deposit", { valueAsNumber: true })}
                  defaultValue={editingResident?.deposit}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leaseStart">Lease Start</Label>
                <Input
                  id="leaseStart"
                  type="date"
                  {...register("leaseStart")}
                  defaultValue={editingResident?.leaseStart ? new Date(editingResident.leaseStart).toISOString().split('T')[0] : ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leaseEnd">Lease End</Label>
                <Input
                  id="leaseEnd"
                  type="date"
                  {...register("leaseEnd")}
                  defaultValue={editingResident?.leaseEnd ? new Date(editingResident.leaseEnd).toISOString().split('T')[0] : ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="idNumber">ID Number</Label>
                <Input
                  id="idNumber"
                   placeholder="Enter ID number or passport"
                  {...register("idNumber")}
                  defaultValue={editingResident?.idNumber}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select
                  defaultValue={editingResident?.paymentMethod || "Bank Transfer"}
                  onValueChange={(_value) => {
                    // Handle payment method change
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                    <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                    <SelectItem value="Check">Check</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isCreating || isUpdating}>
                {editingResident ? "Update Resident" : "Add Resident"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
} 