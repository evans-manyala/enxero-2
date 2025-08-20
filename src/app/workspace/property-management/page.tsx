"use client";

import { useState } from "react";
import { SearchBar } from '@/components/ui/SearchBar';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/unified';
import { Building2, Pencil, Home, Building, Percent, Eye, MapPin, Phone, User, MoreHorizontal, Archive } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useClientTime } from '@/hooks';
import { Property } from "@/types/business";

// Form data type for property creation/editing
type PropertyFormData = {
  name: string;
  location: {
    lat: number;
    long: number;
  };
  type: "Residential" | "Commercial" | "Industrial" | "Mixed Use";
  physicalAddress: string;
  nearbyLandmark?: string;
  city: string;
  phoneNumber?: string;
  manager: string;
  status: "active" | "inactive" | "pending" | "suspended";
};

// Initial data (simulated)
const initialProperties: Property[] = [
  {
    id: "1",
    name: "Sunset Apartments",
    location: {
      lat: 34.0522,
      long: -118.2437
    },
    type: "Residential",
    physicalAddress: "123 Sunset Blvd, Los Angeles, CA 90028",
    nearbyLandmark: "Hollywood Sign",
    city: "Los Angeles",
    phoneNumber: "+1 (555) 123-4567",
    manager: "John Smith",
    status: "active",
    createdAt: new Date("2023-01-01"),
    updatedAt: new Date("2023-01-01"),
    blocks: [],
    commonAreas: []
  },
  {
    id: "2",
    name: "Downtown Office Tower",
    location: {
      lat: 40.7128,
      long: -74.0060
    },
    type: "Commercial",
    physicalAddress: "456 Business Ave, New York, NY 10001",
    city: "New York",
    manager: "Sarah Johnson",
    status: "active",
    createdAt: new Date("2023-02-15"),
    updatedAt: new Date("2023-02-15"),
    blocks: [],
    commonAreas: []
  },
];

export default function PropertiesPage() {
  const [currentTime] = useClientTime();
  const isClient = typeof window !== 'undefined';
  const [searchQuery, setSearchQuery] = useState("");
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [formData, setFormData] = useState<PropertyFormData>({
    name: "",
    location: {
      lat: 0,
      long: 0
    },
    type: "Residential",
    physicalAddress: "",
    nearbyLandmark: "",
    city: "",
    phoneNumber: "",
    manager: "",
    status: "active"
  });

  // Calculate stats
  const activeProperties = properties.filter(p => p.status === "active").length;
  const activeUnits = properties.reduce((total, _p) => total + 1, 0);
  const occupancyRate = 85; // This would be calculated based on actual occupied units

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-500/10 text-green-500",
      inactive: "bg-gray-500/10 text-gray-500",
      pending: "bg-yellow-500/10 text-yellow-500",
      suspended: "bg-red-500/10 text-red-500",
    };
    return <Badge className={variants[status as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>;
  };

  const getTypeBadge = (type: string) => {
    return <Badge variant="outline" className="text-xs">{type}</Badge>;
  };

  const startEditing = (property: Property) => {
    setEditingProperty(property);
    setFormData({
      name: property.name,
      location: property.location,
      type: property.type,
      physicalAddress: property.physicalAddress,
      nearbyLandmark: property.nearbyLandmark,
      city: property.city,
      phoneNumber: property.phoneNumber,
      manager: property.manager,
      status: property.status
    });
    setIsDialogOpen(true);
  };

  const archiveProperty = (propertyId: string) => {
    setProperties(properties.map(property => 
      property.id === propertyId 
        ? { ...property, status: "inactive" as const }
        : property
    ));
  };

  const filteredProperties = properties.filter((property) => {
    return property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.physicalAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.manager.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProperty) {
      // Update existing property
      setProperties(properties.map(property => 
        property.id === editingProperty.id 
          ? { ...property, ...formData, updatedAt: new Date() }
          : property
      ));
    } else {
      // Add new property
      const newProperty: Property = {
        id: String(properties.length + 1),
        ...formData,
        createdAt: new Date(),
        updatedAt: new Date(),
        blocks: [],
        commonAreas: []
      };
      setProperties([...properties, newProperty]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      location: {
        lat: 0,
        long: 0
      },
      type: "Residential",
      physicalAddress: "",
      nearbyLandmark: "",
      city: "",
      phoneNumber: "",
      manager: "",
      status: "active"
    });
    setEditingProperty(null);
    setIsDialogOpen(false);
  };

  return (
    <div className="py-10">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your property portfolio</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Active Properties</div>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProperties}</div>
              <p className="text-xs text-muted-foreground">Total active properties in the system</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Active Units</div>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeUnits}</div>
              <p className="text-xs text-muted-foreground">Total units across all properties</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Occupancy Rate</div>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{occupancyRate}%</div>
              <p className="text-xs text-muted-foreground">Current occupancy across all units</p>
            </CardContent>
          </Card>
        </div>

        {/* Properties Section */}
        <Card className="shadow-lg">
          <CardHeader>
            <div className="text-lg font-semibold">Properties List</div>
            <p className="text-sm text-muted-foreground">A list of all properties in your portfolio</p>
          </CardHeader>
          
        {/* Search and Filters */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1">
                <SearchBar
                placeholder="Search properties..."
                value={searchQuery}
                  onChange={setSearchQuery}
              />
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto">
                      <Building className="h-4 w-4 mr-2" />
                      {editingProperty ? "Edit Property" : "Add Property"}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
              <DialogHeader>
                <DialogTitle>{editingProperty ? 'Edit Property' : 'Add New Property'}</DialogTitle>
                <DialogDescription>
                  {editingProperty ? 'Update property details below.' : 'Fill in the property details below.'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="id">Property ID</Label>
                      <Input
                        id="id"
                        value={editingProperty ? editingProperty.id : properties.length + 1}
                        disabled
                      />
                    </div>
                    <div className="space-y-2">
                          <Label htmlFor="name">Property Name <span className="text-primary">*</span></Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="Enter property name"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                            <Label htmlFor="latitude">Latitude <span className="text-primary">*</span></Label>
                        <Input
                          id="latitude"
                          type="number"
                          step="any"
                          value={formData.location.lat}
                          onChange={(e) => setFormData({ 
                            ...formData, 
                            location: { 
                              ...formData.location, 
                              lat: parseFloat(e.target.value) 
                            } 
                          })}
                          required
                          placeholder="Enter latitude"
                        />
                      </div>
                      <div className="space-y-2">
                            <Label htmlFor="longitude">Longitude <span className="text-primary">*</span></Label>
                        <Input
                          id="longitude"
                          type="number"
                          step="any"
                          value={formData.location.long}
                          onChange={(e) => setFormData({ 
                            ...formData, 
                            location: { 
                              ...formData.location, 
                              long: parseFloat(e.target.value) 
                            } 
                          })}
                          required
                          placeholder="Enter longitude"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                          <Label htmlFor="type">Property Type <span className="text-primary">*</span></Label>
                      <Select
                        value={formData.type}
                        onValueChange={(value) => setFormData({ ...formData, type: value as "Residential" | "Commercial" | "Industrial" | "Mixed Use" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select property type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Residential">Residential</SelectItem>
                          <SelectItem value="Commercial">Commercial</SelectItem>
                          <SelectItem value="Industrial">Industrial</SelectItem>
                          <SelectItem value="Mixed Use">Mixed Use</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                          <Label htmlFor="physicalAddress">Physical Address <span className="text-primary">*</span></Label>
                      <Input
                        id="physicalAddress"
                        value={formData.physicalAddress}
                        onChange={(e) => setFormData({ ...formData, physicalAddress: e.target.value })}
                        required
                        placeholder="Enter physical address"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nearbyLandmark">Nearby Landmark</Label>
                      <Input
                        id="nearbyLandmark"
                        value={formData.nearbyLandmark}
                        onChange={(e) => setFormData({ ...formData, nearbyLandmark: e.target.value })}
                        placeholder="Enter nearby landmark (optional)"
                      />
                    </div>
                    <div className="space-y-2">
                          <Label htmlFor="city">City <span className="text-primary">*</span></Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        placeholder="Enter city"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">Phone Number</Label>
                      <Input
                        id="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="Enter phone number (optional)"
                      />
                    </div>
                    <div className="space-y-2">
                          <Label htmlFor="manager">Manager <span className="text-primary">*</span></Label>
                      <Select
                        value={formData.manager}
                        onValueChange={(value) => setFormData({ ...formData, manager: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select property manager" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="John Smith">John Smith</SelectItem>
                          <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                          <SelectItem value="Michael Brown">Michael Brown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                        <div className="space-y-2">
                          <Label htmlFor="status">Status <span className="text-primary">*</span></Label>
                          <Select
                            value={formData.status}
                            onValueChange={(value) => setFormData({ ...formData, status: value as "active" | "inactive" | "pending" | "suspended" })}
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
                      <Label htmlFor="created">Created</Label>
                      <Input
                        id="created"
                        value={(() => {
                          if (editingProperty) {
                            return editingProperty.createdAt.toLocaleString();
                          }
                          if (isClient) {
                            return currentTime.toLocaleString();
                          }
                          return '';
                        })()}
                        disabled
                      />
                    </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" type="button" onClick={resetForm}>Cancel</Button>
                  <Button type="submit">{editingProperty ? 'Update' : 'Add'} Property</Button>
                </DialogFooter>
              </form>
                </DialogContent>
              </Dialog>
              </div>
            </div>
          </div>
          <CardContent className="p-4">
            {/* Property Cards List */}
            <div className="space-y-2">
              {filteredProperties.map(property => (
                <Card key={property.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          {/* Header Row - Property Name and Badges */}
                          <div className="flex items-center space-x-2 mb-3">
                            <Link 
                              href={`/workspace/property-management/${property.id}?dev=true`} 
                              className="text-lg font-semibold text-blue-600 hover:underline hover:text-blue-800 transition-colors"
                            >
                              {property.name}
                            </Link>
                            {getTypeBadge(property.type)}
                            {getStatusBadge(property.status)}
                          </div>
                          
                          {/* Main Information Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                            {/* Left Column - Contact Info */}
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span className="font-medium">{property.city}</span>
                              </div>
                              {property.phoneNumber && (
                                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                  <Phone className="h-4 w-4" />
                                  <span>{property.phoneNumber}</span>
                                </div>
                              )}
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span className="font-medium">{property.manager}</span>
                              </div>
                            </div>
                            
                            {/* Right Column - Location Details */}
                            <div className="space-y-2">
                              {property.physicalAddress && (
                                <div className="text-sm text-muted-foreground">
                                  <span>Address:</span>
                                  <div className="font-medium">{property.physicalAddress}</div>
                                </div>
                              )}
                              <div className="text-sm text-muted-foreground">
                                <span>Coordinates:</span>
                                <div className="font-mono text-xs">{property.location.lat.toFixed(4)}, {property.location.long.toFixed(4)}</div>
                              </div>
                              {property.nearbyLandmark && (
                                <div className="text-sm text-muted-foreground">
                                  <span>Landmark:</span>
                                  <div className="font-medium">{property.nearbyLandmark}</div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end space-y-3">
                        {/* Metadata */}
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">
                            <div className="font-medium">Property ID</div>
                            <div className="font-mono">{property.id}</div>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            <div className="font-medium">Created</div>
                            <div>{property.createdAt.toLocaleDateString()}</div>
                          </div>
                        </div>
                        
                        {/* Action Menu */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/workspace/property-management/${property.id}?dev=true`}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Property Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => startEditing(property)}>
                              <Pencil className="h-4 w-4 mr-2" />
                              Edit Property
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => archiveProperty(property.id)}
                              variant="destructive"
                              className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
                            >
                              <Archive className="h-4 w-4 mr-2" />
                              Archive Property
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Empty State */}
            {filteredProperties.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery ? "No properties match your search criteria." : "Get started by adding your first property."}
                </p>
                {!searchQuery && (
                  <Button onClick={() => setIsDialogOpen(true)}>
                    <Building className="h-4 w-4 mr-2" />
                    Add Property
                  </Button>
                )}
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 