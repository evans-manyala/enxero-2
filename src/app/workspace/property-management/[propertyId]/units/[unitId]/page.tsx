"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Building2, Users, Car, Plus, ArrowLeft, ParkingCircle, UserCheck } from "lucide-react";
import Link from "next/link";

// Sample data for the unit
const unitData = {
  id: "UNIT-001",
  number: "101",
  blockId: "BLK-001",
  blockName: "Block A",
  status: "Occupied",
  tenureType: "Owner Occupied",
  usageType: "Residential",
  tenant: "Owner",
  rent: 0,
  maintenanceIssues: 0,
  type: "1 Bedroom",
  parkingSpace: "P-101"
};

// Sample data for residents
const initialResidents = [
  {
    id: "RES-001",
    name: "John Smith",
    relationship: "Owner",
    contactNumber: "+1 (555) 123-4567",
    email: "john.smith@example.com",
    moveInDate: "2020-01-15"
  },
  {
    id: "RES-002",
    name: "Sarah Smith",
    relationship: "Spouse",
    contactNumber: "+1 (555) 987-6543",
    email: "sarah.smith@example.com",
    moveInDate: "2020-01-15"
  }
];

// Sample data for vehicles
const initialVehicles = [
  {
    id: "VEH-001",
    make: "Toyota",
    model: "Camry",
    year: "2019",
    color: "Silver",
    licensePlate: "ABC123",
    parkingSpace: "P-101"
  }
];

// Sample data for parking spaces
const initialParkingSpaces = [
  {
    id: "PKG-001",
    spaceNumber: "P-101",
    type: "Covered",
    status: "Assigned",
    assignedTo: "UNIT-001",
    notes: "Main parking space for unit"
  }
];

// Sample tenant data (only one tenant per unit)
const initialTenant = {
  id: "TEN-001",
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  status: "active",
  leaseStart: "2024-01-01",
  leaseEnd: "2024-12-31",
  rent: 1500,
  deposit: 1500,
  paymentMethod: "Bank Transfer"
};

export default function UnitProfilePage() {
  const params = useParams();
  const { propertyId, _unitId } = params;
  
  const [residents, setResidents] = useState(initialResidents);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [parkingSpaces, setParkingSpaces] = useState(initialParkingSpaces);
  const [tenant, setTenant] = useState<typeof initialTenant | null>(initialTenant);
  const [isAddResidentDialogOpen, setIsAddResidentDialogOpen] = useState(false);
  const [isAddVehicleDialogOpen, setIsAddVehicleDialogOpen] = useState(false);
  const [isAddParkingDialogOpen, setIsAddParkingDialogOpen] = useState(false);
  const [isAddTenantDialogOpen, setIsAddTenantDialogOpen] = useState(false);
  
  const [newResident, setNewResident] = useState({
    name: "",
    relationship: "",
    contactNumber: "",
    email: "",
    moveInDate: ""
  });
  
  const [newVehicle, setNewVehicle] = useState({
    make: "",
    model: "",
    year: "",
    color: "",
    licensePlate: "",
    parkingSpace: unitData.parkingSpace
  });

  const [newTenant, setNewTenant] = useState({
    name: "",
    email: "",
    phone: "",
    status: "active" as "active" | "inactive" | "pending" | "suspended",
    leaseStart: "",
    leaseEnd: "",
    rent: 0,
    deposit: 0,
    paymentMethod: "Bank Transfer" as "Cash" | "Bank Transfer" | "Mobile Money" | "Check"
  });

  const [newParking, setNewParking] = useState({
    spaceNumber: "",
    type: "",
    status: "Available",
    assignedTo: unitData.id,
    notes: ""
  });
  
  const handleAddResident = () => {
    if (!newResident.name) {
      return;
    }
    
    const resident = {
      id: `RES-${String(residents.length + 1).padStart(3, '0')}`,
      ...newResident
    };
    
    setResidents([...residents, resident]);
    setIsAddResidentDialogOpen(false);
    setNewResident({
      name: "",
      relationship: "",
      contactNumber: "",
      email: "",
      moveInDate: ""
    });
  };
  
  const handleAddVehicle = () => {
    if (!newVehicle.make || !newVehicle.model || !newVehicle.licensePlate) {
      return;
    }
    
    const vehicle = {
      id: `VEH-${String(vehicles.length + 1).padStart(3, '0')}`,
      ...newVehicle
    };
    
    setVehicles([...vehicles, vehicle]);
    setIsAddVehicleDialogOpen(false);
    setNewVehicle({
      make: "",
      model: "",
      year: "",
      color: "",
      licensePlate: "",
      parkingSpace: unitData.parkingSpace
    });
  };

  const handleAddParking = () => {
    if (!newParking.spaceNumber || !newParking.type) {
      return;
    }
    
    const parking = {
      id: `PKG-${String(parkingSpaces.length + 1).padStart(3, '0')}`,
      ...newParking
    };
    
    setParkingSpaces([...parkingSpaces, parking]);
    setIsAddParkingDialogOpen(false);
    setNewParking({
      spaceNumber: "",
      type: "",
      status: "Available",
      assignedTo: unitData.id,
      notes: ""
    });
  };

  const handleAddTenant = () => {
    if (!newTenant.name || !newTenant.email) {
      return;
    }

    // Only allow one tenant per unit
    if (tenant) {
      alert("This unit already has a tenant. Only one tenant is allowed per unit.");
      return;
    }

    const tenantData = {
      id: `TEN-${Date.now()}`,
      ...newTenant
    };

    setTenant(tenantData);
    setIsAddTenantDialogOpen(false);
    setNewTenant({
      name: "",
      email: "",
      phone: "",
      status: "active",
      leaseStart: "",
      leaseEnd: "",
      rent: 0,
      deposit: 0,
      paymentMethod: "Bank Transfer"
    });
  };
  
  const getStatusBadge = (status: string) => {
    const variants = {
      Occupied: "bg-green-500/10 text-green-500",
      Vacant: "bg-gray-500/10 text-gray-500",
      Reserved: "bg-blue-500/10 text-blue-500",
      "Under contract": "bg-purple-500/10 text-purple-500",
      "Under maintenance": "bg-yellow-500/10 text-yellow-500",
      "Under renovation": "bg-orange-500/10 text-orange-500",
    };
    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{status}</Badge>;
  };

  const getParkingStatusBadge = (status: string) => {
    const variants = {
      Available: "bg-green-500/10 text-green-500",
      Assigned: "bg-blue-500/10 text-blue-500",
      Reserved: "bg-yellow-500/10 text-yellow-500",
      Maintenance: "bg-red-500/10 text-red-500",
    };
    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{status}</Badge>;
  };
  
  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href={`/workspace/property-management/${propertyId}/units?dev=true`}>
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Unit {unitData.number} Profile</h1>
              <p className="text-sm text-muted-foreground mt-1">Block {unitData.blockName} • {getStatusBadge(unitData.status)}</p>
            </div>
          </div>
        </div>
        
        {/* Unit Details Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Unit Details
            </CardTitle>
            <CardDescription>Basic information about this unit</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Unit ID</Label>
                <div className="text-sm">{unitData.id}</div>
              </div>
              <div className="space-y-2">
                <Label>Unit Number</Label>
                <div className="text-sm">{unitData.number}</div>
              </div>
              <div className="space-y-2">
                <Label>Block</Label>
                <div className="text-sm">{unitData.blockName}</div>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <div className="text-sm">{unitData.type}</div>
              </div>
              <div className="space-y-2">
                <Label>Occupancy Status</Label>
                <div>{getStatusBadge(unitData.status)}</div>
              </div>
              <div className="space-y-2">
                <Label>Tenure Type</Label>
                <div className="text-sm">{unitData.tenureType}</div>
              </div>
              <div className="space-y-2">
                <Label>Usage Type</Label>
                <div className="text-sm">{unitData.usageType}</div>
              </div>
              <div className="space-y-2">
                <Label>Parking Space</Label>
                <div className="text-sm">{unitData.parkingSpace}</div>
              </div>
              <div className="space-y-2">
                <Label>Proceeds</Label>
                <div className="text-sm">${unitData.rent.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Residents Card */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full">
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Residents
              </CardTitle>
              <CardDescription>People living in this unit</CardDescription>
              {/* Add Resident button for small devices */}
              <div className="block sm:hidden w-full mt-2">
                <Dialog open={isAddResidentDialogOpen} onOpenChange={setIsAddResidentDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Resident
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Add New Resident</DialogTitle>
                      <DialogDescription>
                        Add a new resident to this unit.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="resident-name">Name <span className="text-red-500">*</span></Label>
                        <Input
                          id="resident-name"
                          value={newResident.name}
                          onChange={(e) => setNewResident({ ...newResident, name: e.target.value })}
                          placeholder="Enter resident name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resident-relationship">Relationship</Label>
                        <Select
                          value={newResident.relationship}
                          onValueChange={(value) => setNewResident({ ...newResident, relationship: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Owner">Owner</SelectItem>
                            <SelectItem value="Tenant">Tenant</SelectItem>
                            <SelectItem value="Spouse">Spouse</SelectItem>
                            <SelectItem value="Child">Child</SelectItem>
                            <SelectItem value="Parent">Parent</SelectItem>
                            <SelectItem value="Sibling">Sibling</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resident-contact">Contact Number</Label>
                        <Input
                          id="resident-contact"
                          value={newResident.contactNumber}
                          onChange={(e) => setNewResident({ ...newResident, contactNumber: e.target.value })}
                          placeholder="Enter contact number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resident-email">Email</Label>
                        <Input
                          id="resident-email"
                          type="email"
                          value={newResident.email}
                          onChange={(e) => setNewResident({ ...newResident, email: e.target.value })}
                          placeholder="Enter email address"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resident-movein">Move-in Date</Label>
                        <Input
                          id="resident-movein"
                          type="date"
                          value={newResident.moveInDate}
                          onChange={(e) => setNewResident({ ...newResident, moveInDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddResidentDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddResident}>Add Resident</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {/* Add Resident button for large devices */}
            <div className="hidden sm:block">
              <Dialog open={isAddResidentDialogOpen} onOpenChange={setIsAddResidentDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Resident
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Resident</DialogTitle>
                    <DialogDescription>
                      Add a new resident to this unit.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="resident-name">Name <span className="text-red-500">*</span></Label>
                      <Input
                        id="resident-name"
                        value={newResident.name}
                        onChange={(e) => setNewResident({ ...newResident, name: e.target.value })}
                        placeholder="Enter resident name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resident-relationship">Relationship</Label>
                      <Select
                        value={newResident.relationship}
                        onValueChange={(value) => setNewResident({ ...newResident, relationship: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select relationship" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Owner">Owner</SelectItem>
                          <SelectItem value="Tenant">Tenant</SelectItem>
                          <SelectItem value="Spouse">Spouse</SelectItem>
                          <SelectItem value="Child">Child</SelectItem>
                          <SelectItem value="Parent">Parent</SelectItem>
                          <SelectItem value="Sibling">Sibling</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resident-contact">Contact Number</Label>
                      <Input
                        id="resident-contact"
                        value={newResident.contactNumber}
                        onChange={(e) => setNewResident({ ...newResident, contactNumber: e.target.value })}
                        placeholder="Enter contact number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resident-email">Email</Label>
                      <Input
                        id="resident-email"
                        type="email"
                        value={newResident.email}
                        onChange={(e) => setNewResident({ ...newResident, email: e.target.value })}
                        placeholder="Enter email address"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="resident-movein">Move-in Date</Label>
                      <Input
                        id="resident-movein"
                        type="date"
                        value={newResident.moveInDate}
                        onChange={(e) => setNewResident({ ...newResident, moveInDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddResidentDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddResident}>Add Resident</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {residents.length > 0 ? (
              <div className="space-y-4">
                {residents.map((resident) => (
                  <div key={resident.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{resident.name}</h3>
                        <p className="text-sm text-muted-foreground">{resident.relationship}</p>
                      </div>
                      <Badge variant="outline">{resident.moveInDate}</Badge>
                    </div>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="font-medium">Contact:</span> {resident.contactNumber}
                      </div>
                      <div>
                        <span className="font-medium">Email:</span> {resident.email}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No residents found. Add a resident to get started.
              </div>
            )}
            <div className="mt-4 flex justify-center">
              <Button
                variant="outline"
                size="sm"
                asChild
              >
                <Link href={`/workspace/property-management/${propertyId}/residents?dev=true`}>
                  View All Residents
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Tenant Card */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full">
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2" />
                Tenant
              </CardTitle>
              <CardDescription>Tenant information for this unit (one tenant per unit)</CardDescription>
              {/* Add Tenant button for small devices */}
              <div className="block sm:hidden w-full mt-2">
                <Dialog open={isAddTenantDialogOpen} onOpenChange={setIsAddTenantDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full" disabled={!!tenant}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Tenant
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Add New Tenant</DialogTitle>
                      <DialogDescription>
                        Add a tenant to this unit. Only one tenant is allowed per unit.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="tenant-name">Name <span className="text-red-500">*</span></Label>
                        <Input
                          id="tenant-name"
                          value={newTenant.name}
                          onChange={(e) => setNewTenant({ ...newTenant, name: e.target.value })}
                          placeholder="Enter tenant name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-email">Email <span className="text-red-500">*</span></Label>
                        <Input
                          id="tenant-email"
                          type="email"
                          value={newTenant.email}
                          onChange={(e) => setNewTenant({ ...newTenant, email: e.target.value })}
                          placeholder="Enter email address"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-phone">Phone</Label>
                        <Input
                          id="tenant-phone"
                          value={newTenant.phone}
                          onChange={(e) => setNewTenant({ ...newTenant, phone: e.target.value })}
                          placeholder="Enter phone number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-status">Status</Label>
                        <Select
                          value={newTenant.status}
                          onValueChange={(value) => setNewTenant({ ...newTenant, status: value as "active" | "inactive" | "pending" | "suspended" })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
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
                        <Label htmlFor="tenant-lease-start">Lease Start Date</Label>
                        <Input
                          id="tenant-lease-start"
                          type="date"
                          value={newTenant.leaseStart}
                          onChange={(e) => setNewTenant({ ...newTenant, leaseStart: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-lease-end">Lease End Date</Label>
                        <Input
                          id="tenant-lease-end"
                          type="date"
                          value={newTenant.leaseEnd}
                          onChange={(e) => setNewTenant({ ...newTenant, leaseEnd: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-rent">Monthly Rent</Label>
                        <Input
                          id="tenant-rent"
                          type="number"
                          value={newTenant.rent}
                          onChange={(e) => setNewTenant({ ...newTenant, rent: Number(e.target.value) })}
                          placeholder="Enter monthly rent"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-deposit">Deposit Amount</Label>
                        <Input
                          id="tenant-deposit"
                          type="number"
                          value={newTenant.deposit}
                          onChange={(e) => setNewTenant({ ...newTenant, deposit: Number(e.target.value) })}
                          placeholder="Enter deposit amount"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tenant-payment">Payment Method</Label>
                        <Select
                          value={newTenant.paymentMethod}
                          onValueChange={(value) => setNewTenant({ ...newTenant, paymentMethod: value as "Cash" | "Bank Transfer" | "Mobile Money" | "Check" })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select payment method" />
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
                      <Button variant="outline" onClick={() => setIsAddTenantDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddTenant}>Add Tenant</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {/* Add Tenant button for large devices */}
            <div className="hidden sm:block">
              <Dialog open={isAddTenantDialogOpen} onOpenChange={setIsAddTenantDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" disabled={!!tenant}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Tenant
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Tenant</DialogTitle>
                    <DialogDescription>
                      Add a tenant to this unit. Only one tenant is allowed per unit.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="tenant-name">Name <span className="text-red-500">*</span></Label>
                      <Input
                        id="tenant-name"
                        value={newTenant.name}
                        onChange={(e) => setNewTenant({ ...newTenant, name: e.target.value })}
                        placeholder="Enter tenant name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-email">Email <span className="text-red-500">*</span></Label>
                      <Input
                        id="tenant-email"
                        type="email"
                        value={newTenant.email}
                        onChange={(e) => setNewTenant({ ...newTenant, email: e.target.value })}
                        placeholder="Enter email address"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-phone">Phone</Label>
                      <Input
                        id="tenant-phone"
                        value={newTenant.phone}
                        onChange={(e) => setNewTenant({ ...newTenant, phone: e.target.value })}
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-status">Status</Label>
                      <Select
                        value={newTenant.status}
                        onValueChange={(value) => setNewTenant({ ...newTenant, status: value as "active" | "inactive" | "pending" | "suspended" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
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
                      <Label htmlFor="tenant-lease-start">Lease Start Date</Label>
                      <Input
                        id="tenant-lease-start"
                        type="date"
                        value={newTenant.leaseStart}
                        onChange={(e) => setNewTenant({ ...newTenant, leaseStart: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-lease-end">Lease End Date</Label>
                      <Input
                        id="tenant-lease-end"
                        type="date"
                        value={newTenant.leaseEnd}
                        onChange={(e) => setNewTenant({ ...newTenant, leaseEnd: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-rent">Monthly Rent</Label>
                      <Input
                        id="tenant-rent"
                        type="number"
                        value={newTenant.rent}
                        onChange={(e) => setNewTenant({ ...newTenant, rent: Number(e.target.value) })}
                        placeholder="Enter monthly rent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-deposit">Deposit Amount</Label>
                      <Input
                        id="tenant-deposit"
                        type="number"
                        value={newTenant.deposit}
                        onChange={(e) => setNewTenant({ ...newTenant, deposit: Number(e.target.value) })}
                        placeholder="Enter deposit amount"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenant-payment">Payment Method</Label>
                      <Select
                        value={newTenant.paymentMethod}
                        onValueChange={(value) => setNewTenant({ ...newTenant, paymentMethod: value as "Cash" | "Bank Transfer" | "Mobile Money" | "Check" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select payment method" />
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
                    <Button variant="outline" onClick={() => setIsAddTenantDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddTenant}>Add Tenant</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {tenant ? (
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{tenant.name}</h3>
                      <p className="text-sm text-muted-foreground">{tenant.email}</p>
                    </div>
                    <Badge variant={tenant.status === "active" ? "default" : "secondary"}>
                      {tenant.status}
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Phone:</span> {tenant.phone}
                    </div>
                    <div>
                      <span className="font-medium">Lease Period:</span> {tenant.leaseStart} - {tenant.leaseEnd}
                    </div>
                    <div>
                      <span className="font-medium">Monthly Rent:</span> ${tenant.rent.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-medium">Deposit:</span> ${tenant.deposit.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-medium">Payment Method:</span> {tenant.paymentMethod}
                    </div>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/workspace/property-management/${propertyId}/tenants?dev=true`}>
                        View All Tenants
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setTenant(null);
                        setIsAddTenantDialogOpen(true);
                      }}
                    >
                      Remove Tenant
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No tenant assigned to this unit. Add a tenant to get started.
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Vehicles Card */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full">
              <CardTitle className="flex items-center">
                <Car className="h-5 w-5 mr-2" />
                Vehicles
              </CardTitle>
              <CardDescription>Vehicles registered to this unit</CardDescription>
              {/* Add Vehicle button for small devices */}
              <div className="block sm:hidden w-full mt-2">
                <Dialog open={isAddVehicleDialogOpen} onOpenChange={setIsAddVehicleDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Vehicle
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Add New Vehicle</DialogTitle>
                      <DialogDescription>
                        Add a new vehicle to this unit.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-make">Make <span className="text-red-500">*</span></Label>
                        <Input
                          id="vehicle-make"
                          value={newVehicle.make}
                          onChange={(e) => setNewVehicle({ ...newVehicle, make: e.target.value })}
                          placeholder="Enter vehicle make"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-model">Model <span className="text-red-500">*</span></Label>
                        <Input
                          id="vehicle-model"
                          value={newVehicle.model}
                          onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                          placeholder="Enter vehicle model"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-year">Year</Label>
                        <Input
                          id="vehicle-year"
                          value={newVehicle.year}
                          onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
                          placeholder="Enter vehicle year"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-color">Color</Label>
                        <Input
                          id="vehicle-color"
                          value={newVehicle.color}
                          onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
                          placeholder="Enter vehicle color"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-license">License Plate <span className="text-red-500">*</span></Label>
                        <Input
                          id="vehicle-license"
                          value={newVehicle.licensePlate}
                          onChange={(e) => setNewVehicle({ ...newVehicle, licensePlate: e.target.value })}
                          placeholder="Enter license plate"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vehicle-parking">Parking Space</Label>
                        <Input
                          id="vehicle-parking"
                          value={newVehicle.parkingSpace}
                          onChange={(e) => setNewVehicle({ ...newVehicle, parkingSpace: e.target.value })}
                          placeholder="Enter parking space"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddVehicleDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddVehicle}>Add Vehicle</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {/* Add Vehicle button for large devices */}
            <div className="hidden sm:block">
              <Dialog open={isAddVehicleDialogOpen} onOpenChange={setIsAddVehicleDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Vehicle
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Vehicle</DialogTitle>
                    <DialogDescription>
                      Add a new vehicle to this unit.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-make">Make <span className="text-red-500">*</span></Label>
                      <Input
                        id="vehicle-make"
                        value={newVehicle.make}
                        onChange={(e) => setNewVehicle({ ...newVehicle, make: e.target.value })}
                        placeholder="Enter vehicle make"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-model">Model <span className="text-red-500">*</span></Label>
                      <Input
                        id="vehicle-model"
                        value={newVehicle.model}
                        onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                        placeholder="Enter vehicle model"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-year">Year</Label>
                      <Input
                        id="vehicle-year"
                        value={newVehicle.year}
                        onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
                        placeholder="Enter vehicle year"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-color">Color</Label>
                      <Input
                        id="vehicle-color"
                        value={newVehicle.color}
                        onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
                        placeholder="Enter vehicle color"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-license">License Plate <span className="text-red-500">*</span></Label>
                      <Input
                        id="vehicle-license"
                        value={newVehicle.licensePlate}
                        onChange={(e) => setNewVehicle({ ...newVehicle, licensePlate: e.target.value })}
                        placeholder="Enter license plate"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-parking">Parking Space</Label>
                      <Input
                        id="vehicle-parking"
                        value={newVehicle.parkingSpace}
                        onChange={(e) => setNewVehicle({ ...newVehicle, parkingSpace: e.target.value })}
                        placeholder="Enter parking space"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddVehicleDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddVehicle}>Add Vehicle</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {vehicles.length > 0 ? (
              <div className="space-y-4">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                        <p className="text-sm text-muted-foreground">{vehicle.color}</p>
                      </div>
                      <Badge variant="outline">{vehicle.licensePlate}</Badge>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="font-medium">Parking Space:</span> {vehicle.parkingSpace}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No vehicles found. Add a vehicle to get started.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Parking Card */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full">
              <CardTitle className="flex items-center">
                <ParkingCircle className="h-5 w-5 mr-2" />
                Parking
              </CardTitle>
              <CardDescription>Parking spaces assigned to this unit</CardDescription>
              {/* Add Parking button for small devices */}
              <div className="block sm:hidden w-full mt-2">
                <Dialog open={isAddParkingDialogOpen} onOpenChange={setIsAddParkingDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Parking
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Add New Parking Space</DialogTitle>
                      <DialogDescription>
                        Add a new parking space to this unit.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="parking-space">Space Number <span className="text-red-500">*</span></Label>
                        <Input
                          id="parking-space"
                          value={newParking.spaceNumber}
                          onChange={(e) => setNewParking({ ...newParking, spaceNumber: e.target.value })}
                          placeholder="Enter parking space number"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parking-type">Type</Label>
                        <Select
                          value={newParking.type}
                          onValueChange={(value) => setNewParking({ ...newParking, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select parking type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Covered">Covered</SelectItem>
                            <SelectItem value="Open Air">Open Air</SelectItem>
                            <SelectItem value="Underground">Underground</SelectItem>
                            <SelectItem value="Visitor">Visitor</SelectItem>
                            <SelectItem value="Handicap">Handicap</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parking-status">Status</Label>
                        <Select
                          value={newParking.status}
                          onValueChange={(value) => setNewParking({ ...newParking, status: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Available">Available</SelectItem>
                            <SelectItem value="Assigned">Assigned</SelectItem>
                            <SelectItem value="Reserved">Reserved</SelectItem>
                            <SelectItem value="Maintenance">Maintenance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parking-notes">Notes</Label>
                        <Input
                          id="parking-notes"
                          value={newParking.notes}
                          onChange={(e) => setNewParking({ ...newParking, notes: e.target.value })}
                          placeholder="Enter additional notes"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddParkingDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddParking}>Add Parking</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {/* Add Parking button for large devices */}
            <div className="hidden sm:block">
              <Dialog open={isAddParkingDialogOpen} onOpenChange={setIsAddParkingDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Parking
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Parking Space</DialogTitle>
                    <DialogDescription>
                      Add a new parking space to this unit.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="parking-space">Space Number <span className="text-red-500">*</span></Label>
                      <Input
                        id="parking-space"
                        value={newParking.spaceNumber}
                        onChange={(e) => setNewParking({ ...newParking, spaceNumber: e.target.value })}
                        placeholder="Enter parking space number"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parking-type">Type</Label>
                      <Select
                        value={newParking.type}
                        onValueChange={(value) => setNewParking({ ...newParking, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select parking type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Covered">Covered</SelectItem>
                          <SelectItem value="Open Air">Open Air</SelectItem>
                          <SelectItem value="Underground">Underground</SelectItem>
                          <SelectItem value="Visitor">Visitor</SelectItem>
                          <SelectItem value="Handicap">Handicap</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parking-status">Status</Label>
                      <Select
                        value={newParking.status}
                        onValueChange={(value) => setNewParking({ ...newParking, status: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Available">Available</SelectItem>
                          <SelectItem value="Assigned">Assigned</SelectItem>
                          <SelectItem value="Reserved">Reserved</SelectItem>
                          <SelectItem value="Maintenance">Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parking-notes">Notes</Label>
                      <Input
                        id="parking-notes"
                        value={newParking.notes}
                        onChange={(e) => setNewParking({ ...newParking, notes: e.target.value })}
                        placeholder="Enter additional notes"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddParkingDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddParking}>Add Parking</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {parkingSpaces.length > 0 ? (
              <div className="space-y-4">
                {parkingSpaces.map((parking) => (
                  <div key={parking.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{parking.spaceNumber}</h3>
                        <p className="text-sm text-muted-foreground">{parking.type}</p>
                      </div>
                      {getParkingStatusBadge(parking.status)}
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="font-medium">Assigned To:</span> {parking.assignedTo}
                    </div>
                    {parking.notes && (
                      <div className="mt-2 text-sm">
                        <span className="font-medium">Notes:</span> {parking.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No parking spaces found. Add a parking space to get started.
              </div>
            )}
            <div className="mt-4 flex justify-center">
              <Button
                variant="outline"
                size="sm"
                asChild
              >
                <Link href={`/workspace/property-management/${propertyId}/parking?dev=true`}>
                  View All Parking Spaces
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 