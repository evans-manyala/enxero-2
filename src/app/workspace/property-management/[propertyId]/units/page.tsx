"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Building2, Pencil, Trash2, Key, Calendar, Clock, TrendingUp, Eye, MoreHorizontal } from "lucide-react";
import { Input } from '@/components/ui/unified';
import { SearchBar } from '@/components/ui/SearchBar';
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from '@/components/ui/unified';
import { useParams } from "next/navigation";

import React from "react";

interface Unit {
  id: string;
  number: string;
  blockId?: string;
  blockName?: string;
  parkingSpace?: string;
  status: string;
  tenureType?: string;
  usageType?: string;
  tenant: string;
  rent: number;
  maintenanceIssues: number;
  type: string;
}

// Available options for dropdowns
const _unitTypes = ["Studio", "1 Bedroom", "2 Bedroom", "3 Bedroom", "Commercial"];
const unitStatus = ["Occupied", "Vacant", "Reserved", "Under contract", "Under maintenance", "Under renovation"];
const tenureTypes = ["Owner Occupied", "Rental", "Leased", "Shared Ownership"];
const usageTypes = ["Residential", "Short Term Rental", "Commercial", "Mixed Use", "Institutional"];

// Sample blocks for the picklist
const sampleBlocks = [
  { id: "BLK-001", name: "Block A" },
  { id: "BLK-002", name: "Block B" },
  { id: "BLK-003", name: "Block C" },
  { id: "BLK-004", name: "Block D" },
];

// Initial units data (simulated)
const initialUnits: Unit[] = [
  {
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
  },
  {
    id: "UNIT-002",
    number: "102",
    blockId: "BLK-001",
    blockName: "Block A",
    status: "Occupied",
    tenureType: "Rental",
    usageType: "Residential",
    tenant: "Michael Chen",
    rent: 2200,
    maintenanceIssues: 0,
    type: "2 Bedroom",
    parkingSpace: "P-102"
  },
  {
    id: "UNIT-003",
    number: "103",
    blockId: "BLK-001",
    blockName: "Block A",
    status: "Occupied",
    tenureType: "Short Term Rental",
    usageType: "Short Term Rental",
    tenant: "Airbnb Guest",
    rent: 180,
    maintenanceIssues: 0,
    type: "Studio",
    parkingSpace: "P-103"
  },
  {
    id: "UNIT-004",
    number: "201",
    blockId: "BLK-002",
    blockName: "Block B",
    status: "Occupied",
    tenureType: "Rental",
    usageType: "Residential",
    tenant: "Emily Rodriguez",
    rent: 1950,
    maintenanceIssues: 1,
    type: "1 Bedroom",
    parkingSpace: "P-201"
  },
  {
    id: "UNIT-005",
    number: "202",
    blockId: "BLK-002",
    blockName: "Block B",
    status: "Vacant",
    tenant: "",
    rent: 2100,
    maintenanceIssues: 0,
    type: "2 Bedroom",
    parkingSpace: "P-202"
  },
  {
    id: "UNIT-006",
    number: "203",
    blockId: "BLK-002",
    blockName: "Block B",
    status: "Under maintenance",
    tenureType: "Rental",
    usageType: "Residential",
    tenant: "David Kim",
    rent: 1850,
    maintenanceIssues: 2,
    type: "1 Bedroom",
    parkingSpace: "P-203"
  },
  {
    id: "UNIT-007",
    number: "301",
    blockId: "BLK-003",
    blockName: "Block C",
    status: "Occupied",
    tenureType: "Rental",
    usageType: "Commercial",
    tenant: "TechStart Inc.",
    rent: 4200,
    maintenanceIssues: 0,
    type: "Commercial",
    parkingSpace: "P-301"
  },
  {
    id: "UNIT-008",
    number: "302",
    blockId: "BLK-003",
    blockName: "Block C",
    status: "Occupied",
    tenureType: "Rental",
    usageType: "Commercial",
    tenant: "GreenLeaf Cafe",
    rent: 3800,
    maintenanceIssues: 0,
    type: "Commercial",
    parkingSpace: "P-302"
  },
  {
    id: "UNIT-009",
    number: "303",
    blockId: "BLK-003",
    blockName: "Block C",
    status: "Under renovation",
    tenant: "",
    rent: 0,
    maintenanceIssues: 3,
    type: "Commercial",
    parkingSpace: "P-303"
  },
  {
    id: "UNIT-010",
    number: "401",
    blockId: "BLK-004",
    blockName: "Block D",
    status: "Occupied",
    tenureType: "Owner Occupied",
    usageType: "Residential",
    tenant: "Owner",
    rent: 0,
    maintenanceIssues: 0,
    type: "3 Bedroom",
    parkingSpace: "P-401"
  },
  {
    id: "UNIT-011",
    number: "402",
    blockId: "BLK-004",
    blockName: "Block D",
    status: "Occupied",
    tenureType: "Rental",
    usageType: "Residential",
    tenant: "Sophia Patel",
    rent: 2300,
    maintenanceIssues: 0,
    type: "2 Bedroom",
    parkingSpace: "P-402"
  },
  {
    id: "UNIT-012",
    number: "403",
    blockId: "BLK-004",
    blockName: "Block D",
    status: "Reserved",
    tenureType: "Rental",
    usageType: "Residential",
    tenant: "Pending",
    rent: 2400,
    maintenanceIssues: 0,
    type: "3 Bedroom",
    parkingSpace: "P-403"
  }
];

export default function UnitsPage() {
  const params = useParams();
  const _propertyId = params.propertyId as string;
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null);
  const [units, setUnits] = useState<Unit[]>(initialUnits);
  const [newUnit, setNewUnit] = useState<Partial<Unit>>({
    number: "",
    blockId: "",
    parkingSpace: "",
    status: "Vacant",
    tenureType: "",
    usageType: "",
    tenant: "",
    rent: 0,
    maintenanceIssues: 0,
  });
  
  const filteredUnits = units.filter((unit) => {
    const matchesSearch =
      unit.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.blockName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.tenant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || unit.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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

  const handleAddUnit = () => {
    if (!newUnit.number) {
      return;
    }

    // Generate a new unit ID
    const newUnitId = `UNIT-${String(units.length + 1).padStart(3, '0')}`;
    
    // Find the block name
    const selectedBlock = sampleBlocks.find(block => block.id === newUnit.blockId);
    const blockName = selectedBlock ? selectedBlock.name : "";
    
    // Create new unit
    const unit: Unit = {
      ...newUnit as Unit,
      id: newUnitId,
      blockName: blockName,
    };

    setUnits([...units, unit]);
    setIsDialogOpen(false);
    setNewUnit({
      number: "",
      blockId: "",
      parkingSpace: "",
      status: "Vacant",
      tenureType: "",
      usageType: "",
      tenant: "",
      rent: 0,
      maintenanceIssues: 0,
    });
  };

  const handleEdit = (unit: Unit) => {
    setEditingUnit(unit);
    setIsEditDialogOpen(true);
  };

  const handleUpdateUnit = () => {
    if (!editingUnit) return;

    setUnits(units.map(unit => 
      unit.id === editingUnit.id ? editingUnit : unit
    ));
    setIsEditDialogOpen(false);
    setEditingUnit(null);
  };

  const handleDelete = (_id: string) => {
    // Implement the delete logic here
  };

  const handleViewDetails = (unit: Unit) => {
    // Navigate to the unit profile page
    window.location.href = `/workspace/property-management/${_propertyId}/units/${unit.id}?dev=true`;
  };

  // Check if tenure and usage types should be shown based on status
  const shouldShowTenureAndUsage = (status: string) => {
    return status !== "Vacant" && status !== "Under renovation";
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">


        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Owner Occupied</CardTitle>
              <Key className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">Units owned by property owner</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rented Long Term</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">Units with long-term tenants</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Short Term Rental</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Units available for short-term stays</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Proceeds</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,500</div>
              <p className="text-xs text-muted-foreground">Monthly rental income</p>
            </CardContent>
          </Card>
        </div>

        {/* Units Table */}
        <Card>
          <CardHeader>
            <div className="text-lg font-semibold">Property Units</div>
            <p className="text-sm text-muted-foreground">Manage units and occupancy</p>
          </CardHeader>
          
          {/* Search and Filters */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <SearchBar
                placeholder="Search units..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {unitStatus.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto justify-center">
                <Building2 className="h-4 w-4 mr-2" />
                Add Unit
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
              <DialogHeader>
                <DialogTitle>Add New Unit</DialogTitle>
                <DialogDescription>
                  Fill in the details for your new unit.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 overflow-y-auto max-h-[calc(90vh-180px)] pr-2">
                    <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="unitId">Unit ID</Label>
                    <Input
                      id="unitId"
                      value="Auto-generated"
                      disabled
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="number">Unit Number <span className="text-primary">*</span></Label>
                    <Input
                      id="number"
                      value={newUnit.number}
                      onChange={(e) => setNewUnit({ ...newUnit, number: e.target.value })}
                      placeholder="Enter unit number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="blockId">Unit Block</Label>
                    <Select
                      value={newUnit.blockId}
                      onValueChange={(value) => setNewUnit({ ...newUnit, blockId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select block (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {sampleBlocks.map((block) => (
                          <SelectItem key={block.id} value={block.id}>
                            {block.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parkingSpace">Parking Space</Label>
                    <Input
                      id="parkingSpace"
                      value={newUnit.parkingSpace}
                      onChange={(e) => setNewUnit({ ...newUnit, parkingSpace: e.target.value })}
                      placeholder="Enter parking space (optional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Occupancy Status</Label>
                    <Select
                      value={newUnit.status}
                      onValueChange={(value) => setNewUnit({ ...newUnit, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select occupancy status" />
                      </SelectTrigger>
                      <SelectContent>
                        {unitStatus.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {shouldShowTenureAndUsage(newUnit.status || "") && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="tenureType">Tenure Type</Label>
                        <Select
                          value={newUnit.tenureType}
                          onValueChange={(value) => setNewUnit({ ...newUnit, tenureType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select tenure type" />
                          </SelectTrigger>
                          <SelectContent>
                            {tenureTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="usageType">Usage Type</Label>
                        <Select
                          value={newUnit.usageType}
                          onValueChange={(value) => setNewUnit({ ...newUnit, usageType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select usage type" />
                          </SelectTrigger>
                          <SelectContent>
                            {usageTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                  
                  <div className="space-y-2">
                    <Label htmlFor="rent">Proceeds</Label>
                    <Input
                      id="rent"
                      type="number"
                      value={newUnit.rent}
                      onChange={(e) => setNewUnit({ ...newUnit, rent: parseFloat(e.target.value) || 0 })}
                      placeholder="Enter proceeds (optional)"
                    />
                  </div>
                </div>
              </div>
              <DialogFooter className="sm:justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button onClick={handleAddUnit} className="w-full sm:w-auto">Add Unit</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <CardContent className="p-4">
            {filteredUnits.length > 0 ? (
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block rounded-md border overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                  <DataTable
                    columns={[
                      {
                        key: "id",
                        header: "Unit ID",
                      },
                      {
                        key: "number",
                        header: "Unit Number",
                      },
                      {
                        key: "blockName",
                        header: "Block Name",
                      },
                      {
                        key: "status",
                        header: "Occupancy Status",
                        cell: (unit: Unit) => getStatusBadge(unit.status),
                      },
                      {
                        key: "tenureType",
                        header: "Tenure Type",
                      },
                      {
                        key: "usageType",
                        header: "Usage Type",
                      },
                      {
                        key: "rent",
                        header: "Proceeds",
                        cell: (unit: Unit) => `$${unit.rent.toLocaleString()}`,
                      },
                      {
                        key: "actions",
                        header: "",
                        cell: (unit: Unit) => (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleViewDetails(unit)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEdit(unit)}>
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Unit
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDelete(unit.id)}
                                className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Unit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ),
                      },
                    ]}
                    data={filteredUnits}
                  />
                </div>
              </div>
                  <div className="mb-4" />
                </div>

                


              </>
            ) : (
              <div className="border rounded-lg p-4 sm:p-8 flex items-center justify-center min-h-[300px] bg-muted/20">
                <div className="text-center">
                  <Building2 className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">
                    {searchQuery ? "No units match your search criteria." : "No units added yet"}
                  </p>
                  {!searchQuery && (
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button onClick={() => setIsDialogOpen(true)} className="w-full sm:w-auto justify-center">
                          <Building2 className="h-4 w-4 mr-2" />
                          Add Unit
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>Edit Unit</DialogTitle>
              <DialogDescription>
                Update the unit details.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 overflow-y-auto max-h-[calc(90vh-180px)] pr-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="edit-id">Unit ID</Label>
                  <Input
                    id="edit-id"
                    value={editingUnit?.id || ""}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-number">Unit Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="edit-number"
                    value={editingUnit?.number || ""}
                    onChange={(e) => setEditingUnit(prev => prev ? {...prev, number: e.target.value} : null)}
                    placeholder="Enter unit number"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-blockId">Unit Block</Label>
                  <Select
                    value={editingUnit?.blockId || ""}
                    onValueChange={(value) => setEditingUnit(prev => prev ? {...prev, blockId: value} : null)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select block (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {sampleBlocks.map((block) => (
                        <SelectItem key={block.id} value={block.id}>
                          {block.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-parkingSpace">Parking Space</Label>
                  <Input
                    id="edit-parkingSpace"
                    value={editingUnit?.parkingSpace || ""}
                    onChange={(e) => setEditingUnit(prev => prev ? {...prev, parkingSpace: e.target.value} : null)}
                    placeholder="Enter parking space (optional)"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Occupancy Status</Label>
                  <Select
                    value={editingUnit?.status || ""}
                    onValueChange={(value) => setEditingUnit(prev => prev ? {...prev, status: value} : null)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select occupancy status" />
                    </SelectTrigger>
                    <SelectContent>
                      {unitStatus.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {shouldShowTenureAndUsage(editingUnit?.status || "") && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="edit-tenureType">Tenure Type</Label>
                      <Select
                        value={editingUnit?.tenureType || ""}
                        onValueChange={(value) => setEditingUnit(prev => prev ? {...prev, tenureType: value} : null)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select tenure type" />
                        </SelectTrigger>
                        <SelectContent>
                          {tenureTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-usageType">Usage Type</Label>
                      <Select
                        value={editingUnit?.usageType || ""}
                        onValueChange={(value) => setEditingUnit(prev => prev ? {...prev, usageType: value} : null)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select usage type" />
                        </SelectTrigger>
                        <SelectContent>
                          {usageTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="edit-rent">Proceeds</Label>
                  <Input
                    id="edit-rent"
                    type="number"
                    value={editingUnit?.rent || 0}
                    onChange={(e) => setEditingUnit(prev => prev ? {...prev, rent: parseFloat(e.target.value) || 0} : null)}
                    placeholder="Enter proceeds (optional)"
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="sm:justify-end gap-2">
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} className="w-full sm:w-auto">
                Cancel
              </Button>
              <Button onClick={handleUpdateUnit} className="w-full sm:w-auto">Update Unit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
} 