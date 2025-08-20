"use client";

import { useState } from 'react';
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { ParkingCircle, Pencil, Trash2, MoreHorizontal, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,  } from '@/components/ui/dialog';
import { Label } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { SearchBar } from '@/components/ui/SearchBar';
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { useParkingStore } from '@/types/state/zustand-parking';
import { ParkingSpace } from "@/types/business";

export default function PropertyParkingPage() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  
  // Mock parking data to avoid API calls
  const mockParkingSpaces: ParkingSpace[] = [
    {
      id: "PKG-001",
      propertyId: propertyId,
      spaceNumber: "A-001",
      blockId: "BLOCK-A",
      type: "Covered",
      status: "Available",
      notes: "Covered parking space near entrance",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "PKG-002",
      propertyId: propertyId,
      spaceNumber: "A-002",
      blockId: "BLOCK-A",
      unitId: "UNIT-001",
      type: "Covered",
      status: "Assigned",
      assignedTo: "UNIT-001",
      notes: "Assigned to Unit 001",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "PKG-003",
      propertyId: propertyId,
      spaceNumber: "B-001",
      blockId: "BLOCK-B",
      type: "Open Air",
      status: "Available",
      notes: "Open air parking space",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "PKG-004",
      propertyId: propertyId,
      spaceNumber: "V-001",
      blockId: "BLOCK-A",
      type: "Visitor",
      status: "Reserved",
      notes: "Visitor parking space",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
  
  const [parkingSpaces, setParkingSpaces] = useState<ParkingSpace[]>(mockParkingSpaces);
  
  const { addParkingSpace, updateParkingSpace, deleteParkingSpace } = useParkingStore();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentParkingId, setCurrentParkingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState("all");
  const [parkingForm, setParkingForm] = useState({
    spaceNumber: "",
    blockId: "",
    type: "Covered" as "Covered" | "Open Air" | "Underground" | "Visitor" | "Handicap",
    status: "Available" as "Available" | "Assigned" | "Reserved" | "Maintenance",
    notes: ""
  });

  // Filter parking spaces based on search query and unit filter
  const filteredParkingSpaces = parkingSpaces.filter((space) => {
    const matchesSearch =
      space.spaceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.blockId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      space.notes?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesUnit = unitFilter === "all" || space.unitId === unitFilter;
    
    return matchesSearch && matchesUnit;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setParkingForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setParkingForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openAddDialog = () => {
    setIsEditMode(false);
    setCurrentParkingId(null);
    setParkingForm({
      spaceNumber: "",
      blockId: "",
      type: "Covered",
      status: "Available",
      notes: ""
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (space: typeof parkingSpaces[0]) => {
    setIsEditMode(true);
    setCurrentParkingId(space.id);
    setParkingForm({
      spaceNumber: space.spaceNumber,
      blockId: space.blockId || "",
      type: space.type,
      status: space.status,
      notes: space.notes || ""
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!parkingForm.spaceNumber.trim()) {
      toast.error("Space number is required");
      return;
    }

    try {
      if (isEditMode && currentParkingId) {
        updateParkingSpace(currentParkingId, parkingForm);
        toast.success("Parking space updated successfully");
      } else {
        addParkingSpace({ 
          ...parkingForm, 
          propertyId,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        toast.success("Parking space added successfully");
      }
      
      setIsDialogOpen(false);
      // Update local state instead of API call
      if (isEditMode && currentParkingId) {
        setParkingSpaces(prev => prev.map(space => 
          space.id === currentParkingId 
            ? { ...space, ...parkingForm, updatedAt: new Date() }
            : space
        ));
      } else {
        const newParkingSpace: ParkingSpace = {
          id: `PKG-${Date.now()}`,
          propertyId,
          ...parkingForm,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setParkingSpaces(prev => [...prev, newParkingSpace]);
      }
    } catch (error) {
      toast.error("Failed to save parking space");
      console.error("Error saving parking space:", error);
    }
  };

  const handleDeleteParkingSpace = async (id: string) => {
    if (confirm("Are you sure you want to delete this parking space?")) {
      try {
        deleteParkingSpace(id);
        toast.success("Parking space deleted successfully");
        // Update local state instead of API call
        setParkingSpaces(prev => prev.filter(space => space.id !== id));
      } catch (error) {
        toast.error("Failed to delete parking space");
        console.error("Error deleting parking space:", error);
      }
    }
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      "Covered": "bg-blue-500/10 text-blue-500",
      "Open Air": "bg-green-500/10 text-green-500",
      "Underground": "bg-purple-500/10 text-purple-500",
      "Visitor": "bg-orange-500/10 text-orange-500",
      "Handicap": "bg-red-500/10 text-red-500",
    };
    return <Badge className={variants[type as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{type}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      "Available": "bg-green-500/10 text-green-500",
      "Assigned": "bg-blue-500/10 text-blue-500",
      "Reserved": "bg-yellow-500/10 text-yellow-500",
      "Maintenance": "bg-red-500/10 text-red-500",
    };
    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{status}</Badge>;
  };

  // No loading or error states needed since we're using mock data

  return (
    <div className="space-y-6">
      <Card className="dark:border-border/40">
        <CardHeader>
          <CardTitle className="dark:text-foreground">Parking Spaces</CardTitle>
          <CardDescription className="dark:text-muted-foreground/90">
            Manage parking spaces for this property
          </CardDescription>
        </CardHeader>
        
        {/* Search and Filters Section */}
        <div className="px-6 pb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <SearchBar
                placeholder="Search parking spaces..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
              <Select value={unitFilter} onValueChange={(value) => setUnitFilter(value)}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Filter by unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Units</SelectItem>
                  <SelectItem value="UNIT-001">Unit 001</SelectItem>
                  <SelectItem value="UNIT-002">Unit 002</SelectItem>
                  <SelectItem value="UNIT-003">Unit 003</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={openAddDialog} className="w-full sm:w-auto">
              <ParkingCircle className="h-4 w-4 mr-2" />
              Add Parking Space
            </Button>
          </div>
        </div>
        
        <CardContent>
          {filteredParkingSpaces.length > 0 ? (
              <div className="space-y-4">
                {filteredParkingSpaces.map((space) => (
                  <Card key={space.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        {/* Left side - Main content */}
                        <div className="flex-1 space-y-3">
                          {/* Header with title and badges */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <ParkingCircle className="h-5 w-5 text-muted-foreground" />
                              <h3 className="text-lg font-semibold">{space.spaceNumber}</h3>
                            </div>
                            {getTypeBadge(space.type)}
                            {getStatusBadge(space.status)}
                          </div>
                          
                          {/* Details stacked vertically */}
                          <div className="space-y-3">
                            <div>
                              <span className="text-sm text-muted-foreground">Block</span>
                              <p className="text-sm font-medium">{space.blockId || "Not assigned"}</p>
                            </div>
                            {space.assignedTo && (
                              <div>
                                <span className="text-sm text-muted-foreground">Assigned to</span>
                                <p className="text-sm font-medium">{space.assignedTo}</p>
                              </div>
                            )}
                            {space.unitId && (
                              <div>
                                <span className="text-sm text-muted-foreground">Unit</span>
                                <p className="text-sm font-medium">{space.unitId}</p>
                              </div>
                            )}
                            {space.notes && (
                              <div>
                                <span className="text-sm text-muted-foreground">Notes</span>
                                <p className="text-sm text-muted-foreground">{space.notes}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Right side - Actions */}
                        <div className="flex items-center ml-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {space.unitId && (
                                <DropdownMenuItem 
                                  onClick={() => window.location.href = `/workspace/property-management/${propertyId}/units/${space.unitId}?dev=true`}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Unit Details
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem onClick={() => openEditDialog(space)}>
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Parking Space
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDeleteParkingSpace(space.id)}
                                className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Parking Space
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground dark:text-muted-foreground/90">
              {searchQuery ? "No parking spaces found matching your search." : "No parking spaces found. Add a parking space to get started."}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {isEditMode ? "Edit Parking Space" : "Add New Parking Space"}
            </DialogTitle>
            <DialogDescription>
              {isEditMode ? "Update parking space details." : "Add a new parking space to this property."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="spaceNumber">Space Number <span className="text-primary">*</span></Label>
              <Input
                id="spaceNumber"
                name="spaceNumber"
                value={parkingForm.spaceNumber}
                onChange={handleInputChange}
                placeholder="Enter parking space number"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="blockId">Block ID</Label>
              <Input
                id="blockId"
                name="blockId"
                value={parkingForm.blockId}
                onChange={handleInputChange}
                placeholder="Enter block ID (optional)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={parkingForm.type}
                onValueChange={(value) => handleSelectChange("type", value)}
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
              <Label htmlFor="status">Status</Label>
              <Select
                value={parkingForm.status}
                onValueChange={(value) => handleSelectChange("status", value)}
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
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                name="notes"
                value={parkingForm.notes}
                onChange={handleInputChange}
                placeholder="Enter additional notes"
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {isEditMode ? "Update" : "Add"} Parking Space
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
} 