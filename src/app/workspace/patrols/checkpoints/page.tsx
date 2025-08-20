"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { 
  Search, 
  Plus, 
  MapPin, 
  QrCode, 
  Edit, 
  Trash2, 
  Download,
  Filter
} from "lucide-react";
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useCheckpoints } from "@/hooks/patrol/useCheckpoints";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import Link from "next/link";

interface Checkpoint {
  id: string;
  name: string;
  description: string;
  type: 'regular' | 'critical';
  status: 'active' | 'inactive';
  location: {
    latitude: number;
    longitude: number;
  };
  qrCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const columns = [
  {
    key: "name",
    header: "Checkpoint Name",
  },
  {
    key: "type",
    header: "Type",
    cell: (item: Checkpoint) => (
      <Badge variant={item.type === 'critical' ? 'destructive' : 'secondary'}>
        {item.type}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (item: Checkpoint) => (
      <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
        {item.status}
      </Badge>
    ),
  },
  {
    key: "location",
    header: "Location",
    cell: (item: Checkpoint) => (
      <div className="text-sm">
        <div>{item.location.latitude.toFixed(6)}</div>
        <div>{item.location.longitude.toFixed(6)}</div>
      </div>
    ),
  },
  {
    key: "createdAt",
    header: "Created",
    cell: (item: Checkpoint) => (
      <div className="text-sm">
        {new Date(item.createdAt).toLocaleDateString()}
      </div>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (_item: Checkpoint) => (
      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <QrCode className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function CheckpointsPage() {
  const { hasPermission } = usePermissions();
  const { isLoading: _isLoading } = useCheckpoints();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  // Mock data for demonstration
  const mockCheckpoints: Checkpoint[] = [
    {
      id: "cp-1",
      name: "Main Gate",
      description: "Primary entrance checkpoint",
      type: 'critical',
      status: 'active',
      location: { latitude: -1.2921, longitude: 36.8219 },
      qrCode: "CP001-MAIN-GATE",
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: "cp-2",
      name: "Reception Area",
      description: "Visitor registration point",
      type: 'regular',
      status: 'active',
      location: { latitude: -1.2921, longitude: 36.8219 },
      qrCode: "CP002-RECEPTION",
      createdAt: new Date('2024-01-16'),
      updatedAt: new Date('2024-01-16')
    },
    {
      id: "cp-3",
      name: "Parking Lot A",
      description: "Vehicle security checkpoint",
      type: 'regular',
      status: 'active',
      location: { latitude: -1.2921, longitude: 36.8219 },
      qrCode: "CP003-PARKING-A",
      createdAt: new Date('2024-01-17'),
      updatedAt: new Date('2024-01-17')
    },
    {
      id: "cp-4",
      name: "Back Entrance",
      description: "Secondary access point",
      type: 'critical',
      status: 'inactive',
      location: { latitude: -1.2921, longitude: 36.8219 },
      qrCode: "CP004-BACK-ENTRANCE",
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18')
    }
  ];

  // Use mock data directly instead of hook data
  const checkpoints = mockCheckpoints;

  const filteredCheckpoints = checkpoints.filter(checkpoint => {
    const matchesSearch = checkpoint.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         checkpoint.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || checkpoint.status === statusFilter;
    const matchesType = typeFilter === 'all' || checkpoint.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <PatrolPermissionGate permission="read:checkpoints">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Checkpoint Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage all checkpoints across properties
            </p>
          </div>
          {hasPermission('create:checkpoints') && (
            <Link href="/workspace/patrols/checkpoints/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Checkpoint
              </Button>
            </Link>
          )}
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search checkpoints..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="regular">Regular</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Checkpoints Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Checkpoints ({filteredCheckpoints.length})</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Bulk Actions
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={filteredCheckpoints}
            />
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Checkpoints</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{checkpoints.length}</div>
              <p className="text-xs text-muted-foreground">
                Across all properties
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Checkpoints</CardTitle>
              <QrCode className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {checkpoints.filter(cp => cp.status === 'active').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently in use
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Points</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {checkpoints.filter(cp => cp.type === 'critical').length}
              </div>
              <p className="text-xs text-muted-foreground">
                High priority locations
              </p>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 