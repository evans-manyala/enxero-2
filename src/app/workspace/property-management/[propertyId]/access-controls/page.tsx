"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/unified';
import { Pencil, Trash2, Printer, Key, MoreHorizontal } from "lucide-react";
import { Input } from '@/components/ui/unified';
import { SearchBar } from '@/components/ui/SearchBar';
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { useForm } from "react-hook-form";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AccessPoint {
  id: string;
  name: string;
  type: string;
  status: string;
  lastUsed: string;
  authorizedUsers: number;
}

interface Pass {
  id: string;
  passNumber: string;
  passType: string;
  issueDate: string;
  status: string;
  lastUsedDate: string;
}

interface PassFormData {
  passType: string;
  frontArtwork: File | null;
  backArtwork: File | null;
  assignedTo: string;
  status: string;
}

const initialAccessPoints: AccessPoint[] = [
  {
    id: "ACC001",
    name: "Main Entrance",
    type: "Entry Point",
    status: "Active",
    lastUsed: "2024-03-19 09:15:23",
    authorizedUsers: 15
  },
  {
    id: "ACC002",
    name: "Server Room",
    type: "Restricted Area",
    status: "Active",
    lastUsed: "2024-03-19 09:30:45",
    authorizedUsers: 5
  },
  {
    id: "ACC003",
    name: "Parking Lot",
    type: "Public Area",
    status: "Maintenance",
    lastUsed: "2024-03-19 10:00:12",
    authorizedUsers: 25
  },
];



interface DataTableColumn<T> {
  key: string;
  header: string;
  cell?: (item: T) => React.ReactNode;
}

export default function AccessControlPage() {
  const [accessPointsSearchQuery, setAccessPointsSearchQuery] = useState("");
  const [passesSearchQuery, setPassesSearchQuery] = useState("");
  const [statusFilter, _setStatusFilter] = useState<string>("all");
  const [typeFilter, _setTypeFilter] = useState<string>("all");
  const [accessPoints, setAccessPoints] = useState<AccessPoint[]>(initialAccessPoints);
  const [accessPointIdCounter, _setAccessPointIdCounter] = useState(initialAccessPoints.length + 1);
  const [passes, setPasses] = useState<Pass[]>([
    {
      id: "PASS0001",
      passNumber: "ENXERO1V0001",
      passType: "Visitor",
      issueDate: "2024-03-15 10:30:00",
      status: "Active",
      lastUsedDate: "2024-03-18 14:22:00"
    },
    {
      id: "PASS0002",
      passNumber: "ENXERO1R0002",
      passType: "Resident",
      issueDate: "2024-03-10 09:15:00",
      status: "Active",
      lastUsedDate: "2024-03-19 08:45:00"
    },
    {
      id: "PASS0003",
      passNumber: "ENXERO1P0003",
      passType: "Parking",
      issueDate: "2024-03-05 11:20:00",
      status: "Active",
      lastUsedDate: "2024-03-19 18:30:00"
    },
    {
      id: "PASS0004",
      passNumber: "ENXERO1W0004",
      passType: "Worker",
      issueDate: "2024-03-01 14:10:00",
      status: "Deleted",
      lastUsedDate: "2024-03-10 16:40:00"
    }
  ]);
  const [passIdCounter, _setPassIdCounter] = useState(initialAccessPoints.length + 1);
  const [selectedPasses, setSelectedPasses] = useState<string[]>([]);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addPassDialogOpen, setAddPassDialogOpen] = useState(false);
  const [_currentPage, _setCurrentPage] = useState(1);
  const _pageSize = 10;
  const companyIdentifier = "ENXERO";
  const propertyId = "1"; // Replace with actual propertyId if available
  const passTypeInitial = "V";
  const passNumber = `${companyIdentifier}${propertyId}${passTypeInitial}${String(passIdCounter).padStart(4, "0")}`;
  const issuedDate = new Date().toISOString().slice(0, 19).replace("T", " ");
  const issuedBy = "System";
  const lastUsed = "-";
  // Sample units for Assigned to
  const sampleUnits = [
    "101", "102", "103", "201", "202", "203", "301", "302", "303", "401", "402", "403"
  ];
  const [newPass, setNewPass] = useState({
    passType: "Visitor",
    frontArtwork: null,
    backArtwork: null,
    assignedTo: "",
    status: "Active"
  });
  const [_passFormData, _setPassFormData] = useState<PassFormData>({
    passType: '',
    frontArtwork: null,
    backArtwork: null,
    assignedTo: '',
    status: 'active'
  });

  const form = useForm<AccessPoint>({
    defaultValues: {
      id: "",
      name: "",
      type: "Entry Point",
      status: "Active",
      authorizedUsers: 0,
    },
  });

  const filteredAccessPoints = accessPoints.filter(
    (point) =>
      (point.name.toLowerCase().includes(accessPointsSearchQuery.toLowerCase()) ||
      point.id.toLowerCase().includes(accessPointsSearchQuery.toLowerCase())) &&
      (statusFilter === "all" || point.status === statusFilter) &&
      (typeFilter === "all" || point.type === typeFilter)
  );

  const filteredPasses = passes.filter(
    (pass) =>
      pass.passNumber.toLowerCase().includes(passesSearchQuery.toLowerCase()) ||
      pass.passType.toLowerCase().includes(passesSearchQuery.toLowerCase()) ||
      pass.status.toLowerCase().includes(passesSearchQuery.toLowerCase())
  );

  const _handleSubmit = (data: AccessPoint) => {
    if (editDialogOpen) {
      setAccessPoints(
        accessPoints.map((point) =>
          point.id === data.id
            ? {
                ...point,
                ...data,
                lastUsed: new Date().toISOString().slice(0, 19).replace("T", " "),
              }
            : point
        )
      );
      toast({
        title: "Success",
        description: "Access point has been updated successfully.",
      });
    } else {
      const newId = `ACC${String(accessPoints.length + 1).padStart(3, "0")}`;
      setAccessPoints([
        {
          ...data,
          id: newId,
          lastUsed: new Date().toISOString().slice(0, 19).replace("T", " "),
        },
        ...accessPoints,
      ]);
      toast({
        title: "Success",
        description: "Access point has been created successfully.",
      });
    }
    setEditDialogOpen(false);
    form.reset();
  };

  const handleDeleteAccessPoint = (id: string) => {
    setAccessPoints(accessPoints.filter(point => point.id !== id));
    toast({
      title: "Success",
      description: "Access point has been deleted successfully.",
    });
  };

  const handleEdit = (record: AccessPoint) => {
    _setPassFormData({
      passType: record.type,
      frontArtwork: null,
      backArtwork: null,
      assignedTo: '',
      status: record.status
    });
  };

  const handleSelectAllPasses = (checked: boolean) => {
    if (checked) {
      setSelectedPasses(passes.map(pass => pass.id));
    } else {
      setSelectedPasses([]);
    }
  };

  const handleSelectPass = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedPasses([...selectedPasses, id]);
    } else {
      setSelectedPasses(selectedPasses.filter(passId => passId !== id));
    }
  };

  const handlePrintSelectedPasses = () => {
    console.log("Printing selected passes:", selectedPasses);
    // Implementation for printing selected passes would go here
  };

  const handlePrintPass = (id: string) => {
    console.log("Printing pass:", id);
    // Implementation for printing a single pass would go here
  };

  const handleDeletePass = (id: string) => {
    setPasses(passes.filter(pass => pass.id !== id));
    setSelectedPasses(selectedPasses.filter(passId => passId !== id));
  };

  const handleFrontArtworkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    _setPassFormData((prev: PassFormData) => ({
      ...prev,
      frontArtwork: file
    }));
  };

  const handleBackArtworkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    _setPassFormData((prev: PassFormData) => ({
      ...prev,
      backArtwork: file
    }));
  };

  const _handleStatusChange = (status: string) => {
    _setPassFormData((prev: PassFormData) => ({
      ...prev,
      status
    }));
  };

  const accessPointColumns: DataTableColumn<AccessPoint>[] = [
    {
      key: "name",
      header: "Name",
    },
    {
      key: "type",
      header: "Type",
    },
    {
      key: "status",
      header: "Status",
      cell: (item: AccessPoint) => (
        <Badge variant={item.status === "Active" ? "default" : "secondary"}>
          {item.status}
        </Badge>
      )
    },
    {
      key: "authorizedUsers",
      header: "Authorized Users",
    },
    {
      key: "actions",
      header: "",
      cell: (item: AccessPoint) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
          </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleEdit(item)}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit Access Point
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => handleDeleteAccessPoint(item.id)}
              className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Access Point
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    }
  ];

  const passColumns: DataTableColumn<Pass>[] = [
    {
      key: "select",
      header: "Select",
      cell: (pass: Pass) => (
        <Checkbox 
          id={`select-pass-${pass.id}`}
          checked={selectedPasses.includes(pass.id)}
          onCheckedChange={(checked) => handleSelectPass(pass.id, checked as boolean)}
        />
      ),
    },
    {
      key: "passNumber",
      header: "Pass Number",
      cell: (pass: Pass) => (
        <div className="min-w-[120px] max-w-[180px] truncate">
          {pass.passNumber}
        </div>
      ),
    },
    {
      key: "passType",
      header: "Pass Type",
      cell: (pass: Pass) => (
        <div className="w-[110px]">
          <Badge variant="secondary">{pass.passType}</Badge>
        </div>
      ),
    },
    {
      key: "issueDate",
      header: "Issue Date",
      cell: (pass: Pass) => (
        <div className="min-w-[140px] truncate">
          {pass.issueDate}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (pass: Pass) => (
        <div className="w-[90px]">
          <Badge
            variant={
              pass.status === "Active"
                ? "default"
                : "destructive"
            }
          >
            {pass.status}
          </Badge>
        </div>
      ),
    },
    {
      key: "lastUsedDate",
      header: "Last Used Date",
      cell: (pass: Pass) => (
        <div className="min-w-[140px] truncate">
          {pass.lastUsedDate}
        </div>
      ),
    },
    {
      key: "actions",
      header: "",
      cell: (pass: Pass) => (
        <div className="flex items-center space-x-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handlePrintPass(pass.id)}
                >
                  <Printer className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Print Pass</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeletePass(pass.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Delete Pass</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Access Control</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage access points and permissions
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Visitor passes</CardTitle>
              <Key className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground">Total visitor passes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resident passes</CardTitle>
              <Key className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">Total resident passes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vehicles passes</CardTitle>
              <Key className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">27</div>
              <p className="text-xs text-muted-foreground">Total vehicle passes</p>
            </CardContent>
          </Card>
        </div>

        {/* Access Points List */}
        <Card>
          <CardHeader>
            <CardTitle>Access Points</CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage access points and control entry permissions for this property.
            </p>
          </CardHeader>
          
          {/* Search and Filters Section */}
          <div className="px-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <SearchBar
                  placeholder="Search access points..."
                  value={accessPointsSearchQuery}
                  onChange={setAccessPointsSearchQuery}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 gap-2 w-full sm:w-auto">
                <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto justify-center">
                      <Key className="h-4 w-4 mr-1" />
                      Add Access Point
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
                    <DialogHeader>
                      <DialogTitle>Add New Access Point</DialogTitle>
                      <p className="text-sm text-muted-foreground">
                        Fill in the access point details below.
                      </p>
                    </DialogHeader>
                    <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">ID</label>
                          <Input value={`ACC${String(accessPointIdCounter).padStart(3, "0")}`} disabled className="bg-muted" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Name</label>
                          <Input required placeholder="Enter access point name" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Access Type</label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select access type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Entry/Exit">Entry/Exit</SelectItem>
                              <SelectItem value="Restricted">Restricted</SelectItem>
                              <SelectItem value="Parking">Parking</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Status</label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Open">Open</SelectItem>
                              <SelectItem value="Closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" type="button" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Access Point</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        
          <CardContent>
            {/* Access Points DataTable */}
            <DataTable
              data={filteredAccessPoints}
              columns={accessPointColumns}
              pageSize={10}
              searchKey="name"
            />


          </CardContent>
        </Card>

        {/* Passes List */}
        <Card>
          <CardHeader>
            <CardTitle>Passes</CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage visitor, resident, and vehicle passes for property access.
            </p>
          </CardHeader>
          
          {/* Search and Filters Section */}
          <div className="px-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <SearchBar
                  placeholder="Search passes..."
                  value={passesSearchQuery}
                  onChange={setPassesSearchQuery}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 gap-2 w-full sm:w-auto">
                <Dialog open={addPassDialogOpen} onOpenChange={setAddPassDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setAddPassDialogOpen(true)} className="w-full sm:w-auto justify-center">
                      <Key className="h-4 w-4 mr-2" />
                      Add Pass
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
                    <DialogHeader>
                      <DialogTitle>Add New Pass</DialogTitle>
                      <p className="text-sm text-muted-foreground">
                        Fill in the pass details below.
                      </p>
                    </DialogHeader>
                    <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Pass Type</label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select pass type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Visitor">Visitor</SelectItem>
                              <SelectItem value="Resident">Resident</SelectItem>
                              <SelectItem value="Vehicle">Vehicle</SelectItem>
                              <SelectItem value="Staff">Staff</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Assigned To</label>
                          <Input required placeholder="Enter assigned person/vehicle" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Status</label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Inactive">Inactive</SelectItem>
                              <SelectItem value="Expired">Expired</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" type="button" onClick={() => setAddPassDialogOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Pass</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
          <CardContent>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="select-all-passes" 
                  checked={selectedPasses.length === passes.length} 
                  onCheckedChange={handleSelectAllPasses}
                />
                <label htmlFor="select-all-passes" className="text-sm font-medium">Select All</label>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlePrintSelectedPasses}
                disabled={selectedPasses.length === 0}
              >
                <Printer className="h-4 w-4 mr-2" />
                Print Selected
              </Button>
            </div>
            
            {/* Desktop Table View */}
            <div className="hidden lg:block">
            <DataTable columns={passColumns} data={filteredPasses} />
            </div>
            <div className="mb-4" />

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-4">
              {filteredPasses.map((pass) => (
                <Card key={pass.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{pass.passNumber}</h3>
                        <Badge variant={pass.status === "Active" ? "default" : "secondary"}>
                          {pass.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">{pass.id}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Pass Type:</span>
                        <span className="text-sm font-medium">{pass.passType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Issue Date:</span>
                        <span className="text-sm font-medium">{pass.issueDate}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Last Used:</span>
                        <span className="text-sm font-medium">{pass.lastUsedDate}</span>
                      </div>
                    </div>

                    {/* Action Buttons at Bottom */}
                    <div className="flex items-center justify-end gap-1 pt-3 mt-3 border-t">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handlePrintPass(pass.id)}
                        className="h-8 w-8"
                      >
                        <Printer className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDeletePass(pass.id)}
                        className="h-8 w-8"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Edit Access Point</DialogTitle>
            <p className="text-sm text-muted-foreground">
              Update access point details below.
            </p>
          </DialogHeader>
          <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">ID</label>
                <Input value={`ACC${String(accessPointIdCounter).padStart(3, "0")}`} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input required placeholder="Enter access point name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Access Type</label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select access type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Entry/Exit">Entry/Exit</SelectItem>
                    <SelectItem value="Restricted">Restricted</SelectItem>
                    <SelectItem value="Parking">Parking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => setEditDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Update Access Point</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={addPassDialogOpen} onOpenChange={setAddPassDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Add Pass</DialogTitle>
            <p className="text-sm text-muted-foreground">Fill in the pass details below.</p>
          </DialogHeader>
          <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">ID</label>
                <Input value={`PASS${String(passIdCounter).padStart(4, "0")}`} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Pass Number</label>
                <Input value={passNumber} disabled required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Pass Type</label>
                <Select value={newPass.passType} onValueChange={v => setNewPass(p => ({ ...p, passType: v }))} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select pass type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Visitor">Visitor</SelectItem>
                    <SelectItem value="Resident">Resident</SelectItem>
                    <SelectItem value="Worker">Worker</SelectItem>
                    <SelectItem value="Parking">Parking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Issued Date</label>
                <Input value={issuedDate} disabled />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Issued By</label>
                <Input value={issuedBy} disabled />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Used</label>
                <Input value={lastUsed} disabled />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Front Artwork</label>
                <Input type="file" required onChange={handleFrontArtworkChange} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Back Artwork</label>
                <Input type="file" onChange={handleBackArtworkChange} />
              </div>
              {newPass.passType === "Parking" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assigned to</label>
                  <Select value={newPass.assignedTo} onValueChange={v => setNewPass(p => ({ ...p, assignedTo: v }))} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit number" />
                    </SelectTrigger>
                    <SelectContent>
                      {sampleUnits.map(unit => (
                        <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={newPass.status} onValueChange={v => setNewPass(p => ({ ...p, status: v }))} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Deleted">Deleted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => setAddPassDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Add Pass</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
