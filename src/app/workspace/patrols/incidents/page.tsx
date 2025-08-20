"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { Search, Plus, AlertTriangle, Clock, MapPin, User, Edit, Eye } from 'lucide-react';
import { PatrolPermissionGate } from "@/components/rbac/PatrolPermissionGate";
import { useIncidents } from "@/hooks/patrol/useIncidents";
import { usePermissions } from "@/hooks/use-rbac/usePermissions";
import Link from "next/link";

interface Incident {
  id: string;
  title: string;
  description: string;
  category: 'security' | 'maintenance' | 'safety';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: {
    name: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  reportedBy: string;
  reportedAt: Date;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  assignedTo?: string;
  evidence: {
    photos: string[];
    videos: string[];
    notes: string;
  };
  resolution?: {
    resolvedBy: string;
    resolvedAt: Date;
    resolution: string;
  };
}

const columns = [
  {
    key: "title",
    header: "Incident",
    cell: (item: Incident) => (
      <div>
        <div className="font-medium">{item.title}</div>
        <div className="text-sm text-muted-foreground">{item.description}</div>
      </div>
    ),
  },
  {
    key: "category",
    header: "Category",
    cell: (item: Incident) => {
      const category = item.category;
      const getCategoryColor = (category: string) => {
        switch (category) {
          case 'security':
            return 'bg-red-100 text-red-800';
          case 'maintenance':
            return 'bg-yellow-100 text-yellow-800';
          case 'safety':
            return 'bg-orange-100 text-orange-800';
          default:
            return 'bg-gray-100 text-gray-800';
        }
      };
      return <Badge className={getCategoryColor(category)}>{category}</Badge>;
    },
  },
  {
    key: "severity",
    header: "Severity",
    cell: (item: Incident) => {
      const severity = item.severity;
      const getSeverityColor = (severity: string) => {
        switch (severity) {
          case 'critical':
            return 'bg-red-100 text-red-800';
          case 'high':
            return 'bg-orange-100 text-orange-800';
          case 'medium':
            return 'bg-yellow-100 text-yellow-800';
          case 'low':
            return 'bg-green-100 text-green-800';
          default:
            return 'bg-gray-100 text-gray-800';
        }
      };
      return <Badge className={getSeverityColor(severity)}>{severity}</Badge>;
    },
  },
  {
    key: "location.name",
    header: "Location",
    cell: (item: Incident) => (
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">{item.location.name}</span>
      </div>
    ),
  },
  {
    key: "reportedBy",
    header: "Reported By",
    cell: (item: Incident) => (
      <div className="flex items-center gap-2">
        <User className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">{item.reportedBy}</span>
      </div>
    ),
  },
  {
    key: "reportedAt",
    header: "Reported",
    cell: (item: Incident) => (
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">{item.reportedAt.toLocaleDateString()}</span>
      </div>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (item: Incident) => {
      const status = item.status;
      const getStatusColor = (status: string) => {
        switch (status) {
          case 'open':
            return 'bg-red-100 text-red-800';
          case 'investigating':
            return 'bg-yellow-100 text-yellow-800';
          case 'resolved':
            return 'bg-green-100 text-green-800';
          case 'closed':
            return 'bg-gray-100 text-gray-800';
          default:
            return 'bg-gray-100 text-gray-800';
        }
      };
      return <Badge className={getStatusColor(status)}>{status}</Badge>;
    },
  },
  {
    key: "actions",
    header: "Actions",
    cell: (_item: Incident) => (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">
          <Eye className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline">
          <Edit className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

export default function IncidentsPage() {
  const { hasPermission: _hasPermission } = usePermissions();
  const { isLoading: _isLoading } = useIncidents();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data for demonstration
  const mockIncidents: Incident[] = [
    {
      id: "incident-1",
      title: "Suspicious Activity at Main Gate",
      description: "Unknown person attempting to access restricted area",
      category: 'security',
      severity: 'high',
      location: {
        name: "Main Gate",
        coordinates: { latitude: -1.2921, longitude: 36.8219 }
      },
      reportedBy: "John Smith",
      reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'investigating',
      assignedTo: "Security Team",
      evidence: {
        photos: ["photo1.jpg", "photo2.jpg"],
        videos: ["video1.mp4"],
        notes: "Person was wearing dark clothing and appeared to be taking photos"
      }
    },
    {
      id: "incident-2",
      title: "Broken Security Camera",
      description: "Camera 3 in parking area is not functioning",
      category: 'maintenance',
      severity: 'medium',
      location: {
        name: "Parking Area",
        coordinates: { latitude: -1.2921, longitude: 36.8219 }
      },
      reportedBy: "Sarah Johnson",
      reportedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      status: 'open',
      evidence: {
        photos: ["camera1.jpg"],
        videos: [],
        notes: "Camera appears to be offline, no video feed"
      }
    },
    {
      id: "incident-3",
      title: "Wet Floor in Reception",
      description: "Water leak causing slippery floor condition",
      category: 'safety',
      severity: 'low',
      location: {
        name: "Reception Area",
        coordinates: { latitude: -1.2921, longitude: 36.8219 }
      },
      reportedBy: "Mike Wilson",
      reportedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      status: 'resolved',
      assignedTo: "Maintenance Team",
      evidence: {
        photos: ["floor1.jpg"],
        videos: [],
        notes: "Leak from ceiling, floor is wet and slippery"
      },
      resolution: {
        resolvedBy: "Maintenance Team",
        resolvedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
        resolution: "Leak fixed, floor cleaned and dried"
      }
    }
  ];

  // Use mock data directly instead of hook data
  const incidents = mockIncidents;

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         incident.location.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || incident.category === categoryFilter;
    const matchesSeverity = severityFilter === "all" || incident.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesSeverity && matchesStatus;
  });

  const totalIncidents = incidents.length;
  const openIncidents = incidents.filter(incident => incident.status === 'open').length;
  const criticalIncidents = incidents.filter(incident => incident.severity === 'critical').length;
  const resolvedIncidents = incidents.filter(incident => incident.status === 'resolved').length;

  return (
    <PatrolPermissionGate permission="read:incidents">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Incident Management</h1>
            <p className="text-muted-foreground">Report and manage security incidents</p>
          </div>
          <PatrolPermissionGate permission="create:incidents">
            <Link href="/workspace/patrols/incidents/create">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Report Incident
              </Button>
            </Link>
          </PatrolPermissionGate>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search incidents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Categories</option>
            <option value="security">Security</option>
            <option value="maintenance">Maintenance</option>
            <option value="safety">Safety</option>
          </select>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Severity</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalIncidents}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Incidents</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{openIncidents}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Incidents</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{criticalIncidents}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{resolvedIncidents}</div>
            </CardContent>
          </Card>
        </div>

        {/* Incidents Table */}
        <Card>
          <CardHeader>
            <CardTitle>Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={filteredIncidents}
            />
          </CardContent>
        </Card>
        </div>
      </div>
    </PatrolPermissionGate>
  );
} 